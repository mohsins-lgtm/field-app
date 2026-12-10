// Netlify function: lets an ADMIN create users, deactivate/activate them,
// and reset passwords. It uses the secret "service role" key, which is
// stored in Netlify settings (never in the website files).

const URL_ = process.env.SUPABASE_URL;
const KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ROLES = ['worker', 'supervisor', 'main_supervisor', 'admin'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const reply = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

async function sbFetch(path, opts = {}) {
  const res = await fetch(`${URL_}${path}`, {
    ...opts,
    headers: {
      apikey: KEY,
      Authorization: `Bearer ${KEY}`,
      'Content-Type': 'application/json',
      ...(opts.headers || {}),
    },
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  return { ok: res.ok, status: res.status, data };
}

async function createUser(b) {
  const email = String(b.email || '').trim().toLowerCase();
  const full_name = String(b.full_name || '').trim();
  const phone = String(b.phone || '').replace(/\D/g, '');
  if (!full_name) return reply(400, { error: 'Full name is required' });
  if (!EMAIL_RE.test(email)) return reply(400, { error: 'A valid email is required' });
  if (!/^\d{10}$/.test(phone)) return reply(400, { error: 'Phone must have 10 digits' });
  if (!ROLES.includes(b.role)) return reply(400, { error: 'Role must be worker, supervisor, main_supervisor or admin' });
  if (!b.password || b.password.length < 8) return reply(400, { error: 'Password must be at least 8 characters' });

  const created = await sbFetch('/auth/v1/admin/users', {
    method: 'POST',
    body: JSON.stringify({ email, password: b.password, email_confirm: true }),
  });
  if (!created.ok) {
    return reply(400, {
      error: created.data?.msg || created.data?.error_description || 'Could not create login (is this email already used?)',
    });
  }
  const id = created.data.id;

  const prof = await sbFetch('/rest/v1/profiles', {
    method: 'POST',
    headers: { Prefer: 'return=representation' },
    body: JSON.stringify({
      id,
      email,
      full_name,
      phone,
      role: b.role,
      supervisor_id: b.supervisor_id || null,
      village: b.village ? String(b.village).trim() : null,
      active: true,
    }),
  });
  if (!prof.ok) {
    // Roll back the login so there is no half-created user.
    await sbFetch(`/auth/v1/admin/users/${id}`, { method: 'DELETE' });
    return reply(400, { error: 'Could not save profile: ' + (prof.data?.message || prof.status) });
  }
  return reply(200, { ok: true, id });
}

async function setActive(b) {
  const r = await sbFetch(`/auth/v1/admin/users/${b.user_id}`, {
    method: 'PUT',
    body: JSON.stringify({ ban_duration: b.active ? 'none' : '876000h' }), // ~100 years = blocked
  });
  if (!r.ok) return reply(400, { error: 'Could not change status' });
  await sbFetch(`/rest/v1/profiles?id=eq.${b.user_id}`, {
    method: 'PATCH',
    body: JSON.stringify({ active: !!b.active }),
  });
  return reply(200, { ok: true });
}

async function resetPassword(b) {
  if (!b.password || b.password.length < 8) return reply(400, { error: 'Password must be at least 8 characters' });
  const r = await sbFetch(`/auth/v1/admin/users/${b.user_id}`, {
    method: 'PUT',
    body: JSON.stringify({ password: b.password }),
  });
  if (!r.ok) return reply(400, { error: 'Could not reset password' });
  return reply(200, { ok: true });
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return reply(405, { error: 'Use POST' });
  if (!URL_ || !KEY) return reply(500, { error: 'Server not set up. Missing in Netlify: ' + [!URL_ && 'SUPABASE_URL', !KEY && 'SUPABASE_SERVICE_ROLE_KEY'].filter(Boolean).join(', ') + '. Add them under Environment variables, then Trigger deploy.' });

  // 1. Who is calling? Check their sign-in token.
  const token = (event.headers.authorization || event.headers.Authorization || '').replace(/^Bearer /, '');
  if (!token) return reply(401, { error: 'Please sign in again' });
  const who = await fetch(`${URL_}/auth/v1/user`, { headers: { apikey: KEY, Authorization: `Bearer ${token}` } });
  if (!who.ok) return reply(401, { error: 'Please sign in again' });
  const caller = await who.json();

  // 2. Only admins may continue.
  const callerProfile = await sbFetch(`/rest/v1/profiles?id=eq.${caller.id}&select=role`);
  if (!callerProfile.ok || !['admin', 'main_supervisor'].includes(callerProfile.data?.[0]?.role)) {
    const rows = Array.isArray(callerProfile.data) ? callerProfile.data.length : 'n/a';
    return reply(403, { error: `Only admins can manage users. Lookup for your login: status ${callerProfile.status}, profile rows found ${rows}, role ${callerProfile.data?.[0]?.role ?? 'none'}. Check the profiles table (see README).` });
  }

  const callerRole = callerProfile.data[0].role;

  // 3. Do the requested action.
  let body = {};
  try { body = JSON.parse(event.body || '{}'); } catch { return reply(400, { error: 'Bad request' }); }
  // Main supervisors can manage everyone except admin accounts.
  if (callerRole === 'main_supervisor') {
    if (body.role === 'admin') return reply(403, { error: 'Main supervisors cannot create admin accounts' });
    if (['set_active', 'reset_password'].includes(body.action)) {
      const target = await sbFetch(`/rest/v1/profiles?id=eq.${body.user_id}&select=role`);
      if (target.data?.[0]?.role === 'admin') return reply(403, { error: 'Main supervisors cannot change admin accounts' });
    }
  }

  try {
    switch (body.action) {
      case 'create': return await createUser(body);
      case 'set_active': return await setActive(body);
      case 'reset_password': return await resetPassword(body);
      default: return reply(400, { error: 'Unknown action' });
    }
  } catch (err) {
    return reply(500, { error: err.message });
  }
};
