// Netlify function: stores photos and voice notes in Microsoft OneDrive.
// Actions: "upload", "links" (temporary view links), "delete".
// Every request is checked against the signed-in user:
//   • uploads and deletes only in the user's own folder
//   • view links only for files the user is allowed to see (checked by the
//     database's own security rules, using the user's sign-in)
// Microsoft settings come from Netlify environment variables (see README).

const URL_ = process.env.SUPABASE_URL;
const ANON = process.env.SUPABASE_ANON_KEY;
const MS_TENANT = process.env.MS_TENANT_ID;
const MS_CLIENT = process.env.MS_CLIENT_ID;
const MS_SECRET = process.env.MS_CLIENT_SECRET;
const MS_USER = process.env.MS_STORAGE_USER;             // the OneDrive account that holds the files
const ROOT = (process.env.ONEDRIVE_ROOT || 'FieldWork').replace(/^\/+|\/+$/g, '');
const GRAPH = 'https://graph.microsoft.com/v1.0';
const DRIVE = `${GRAPH}/users/${encodeURIComponent(MS_USER || 'missing')}/drive`;
const MAX_BYTES = 4 * 1024 * 1024;                        // 4 MB per file (fits the function's request limit)

// key = photos|audio / user-id / yyyy-mm-dd / file-name
const KEY_RE = /^(photos|audio)\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/(\d{4}-\d{2}-\d{2})\/([A-Za-z0-9._-]+)$/;
// path = user-id / yyyy-mm-dd / file-name (as stored in the database)
const PATH_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/\d{4}-\d{2}-\d{2}\/[A-Za-z0-9._-]+$/;

const reply = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

let tokenCache = { token: null, exp: 0 };
const knownFolders = new Set();

// Sign in to Microsoft as the app (no user password involved).
async function graphToken() {
  if (tokenCache.token && Date.now() < tokenCache.exp - 60000) return tokenCache.token;
  const body = new URLSearchParams({
    client_id: MS_CLIENT,
    client_secret: MS_SECRET,
    scope: 'https://graph.microsoft.com/.default',
    grant_type: 'client_credentials',
  });
  const r = await fetch(`https://login.microsoftonline.com/${MS_TENANT}/oauth2/v2.0/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  const j = await r.json();
  if (!r.ok) throw new Error('Microsoft sign-in failed: ' + (j.error_description || j.error || r.status));
  tokenCache = { token: j.access_token, exp: Date.now() + j.expires_in * 1000 };
  return j.access_token;
}

const encPath = (p) => p.split('/').map(encodeURIComponent).join('/');
const fullPath = (key) => `${ROOT}/${key}`;
const itemUrl = (key, suffix = '') => `${DRIVE}/root:/${encPath(fullPath(key))}${suffix}`;

// Create the folders on the way to the file (once per warm function instance).
async function ensureFolders(key, token) {
  const parts = fullPath(key).split('/');
  parts.pop();
  let parent = '';
  for (const name of parts) {
    const folder = parent ? `${parent}/${name}` : name;
    if (!knownFolders.has(folder)) {
      const url = parent ? `${DRIVE}/root:/${encPath(parent)}:/children` : `${DRIVE}/root/children`;
      const r = await fetch(url, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, folder: {}, '@microsoft.graph.conflictBehavior': 'fail' }),
      });
      if (!r.ok && r.status !== 409) throw new Error(`Could not create folder ${folder} (${r.status})`);
      knownFolders.add(folder);
    }
    parent = folder;
  }
}

// Who is signed in? Returns the user id, or null.
async function whoami(token) {
  const r = await fetch(`${URL_}/auth/v1/user`, { headers: { apikey: ANON, Authorization: `Bearer ${token}` } });
  if (!r.ok) return null;
  const j = await r.json();
  return j.id || null;
}

// Which of these stored paths can this user see? The database's own rules decide.
async function visiblePaths(token, kind, paths) {
  const table = kind === 'photos' ? 'photos' : 'work_logs';
  const col = kind === 'photos' ? 'storage_path' : 'audio_path';
  const list = paths.map((p) => `"${p}"`).join(',');
  const url = `${URL_}/rest/v1/${table}?select=${col}&${col}=in.${encodeURIComponent('(' + list + ')')}`;
  const r = await fetch(url, { headers: { apikey: ANON, Authorization: `Bearer ${token}` } });
  if (!r.ok) return new Set();
  const rows = await r.json();
  return new Set(rows.map((row) => row[col]));
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return reply(405, { error: 'Use POST' });
  if (!URL_ || !ANON || !MS_TENANT || !MS_CLIENT || !MS_SECRET || !MS_USER) {
    return reply(500, { error: 'Storage not set up: check the Microsoft and Supabase settings in Netlify' });
  }
  const token = (event.headers.authorization || event.headers.Authorization || '').replace(/^Bearer /, '');
  const uid = token ? await whoami(token) : null;
  if (!uid) return reply(401, { error: 'Please sign in again' });

  let body = {};
  try { body = JSON.parse(event.body || '{}'); } catch { return reply(400, { error: 'Bad request' }); }

  try {
    // ---------- upload a photo or voice note into the user's own folder ----------
    if (body.action === 'upload') {
      const m = KEY_RE.exec(body.key || '');
      if (!m || m[2] !== uid) return reply(403, { error: 'Not allowed to save there' });
      const buf = Buffer.from(String(body.data || ''), 'base64');
      if (!buf.length) return reply(400, { error: 'Empty file' });
      if (buf.length > MAX_BYTES) return reply(413, { error: 'File is too large (over 4 MB)' });
      const microsoft = await graphToken();
      await ensureFolders(body.key, microsoft);
      const r = await fetch(itemUrl(body.key, '/content'), {
        method: 'PUT',
        headers: { Authorization: `Bearer ${microsoft}`, 'Content-Type': body.contentType || 'application/octet-stream' },
        body: buf,
      });
      if (!r.ok) return reply(502, { error: `OneDrive upload failed (${r.status})` });
      return reply(200, { ok: true });
    }

    // ---------- temporary view links for files the user can see ----------
    if (body.action === 'links') {
      const items = Array.isArray(body.items) ? body.items.slice(0, 100) : [];
      const byKind = { photos: [], audio: [] };
      for (const it of items) {
        if (byKind[it.kind] && PATH_RE.test(it.path || '')) byKind[it.kind].push(it.path);
      }
      const microsoft = await graphToken();
      const urls = {};
      for (const kind of Object.keys(byKind)) {
        const allowed = byKind[kind].length ? await visiblePaths(token, kind, [...new Set(byKind[kind])]) : new Set();
        const keys = [...allowed].map((p) => `${kind}/${p}`);
        // Ask OneDrive for each file's link (in small groups to keep it fast).
        for (let i = 0; i < keys.length; i += 10) {
          await Promise.all(keys.slice(i, i + 10).map(async (key) => {
            const r = await fetch(itemUrl(key), { headers: { Authorization: `Bearer ${microsoft}` } });
            if (!r.ok) return;
            const j = await r.json();
            if (j['@microsoft.graph.downloadUrl']) urls[key] = j['@microsoft.graph.downloadUrl'];
          }));
        }
      }
      return reply(200, { urls });
    }

    // ---------- delete (only in the user's own folder) ----------
    if (body.action === 'delete') {
      const m = KEY_RE.exec(body.key || '');
      if (!m || m[2] !== uid) return reply(403, { error: 'Not allowed to delete that' });
      const microsoft = await graphToken();
      const r = await fetch(itemUrl(body.key), { method: 'DELETE', headers: { Authorization: `Bearer ${microsoft}` } });
      if (!r.ok && r.status !== 404) return reply(502, { error: `OneDrive delete failed (${r.status})` });
      return reply(200, { ok: true });
    }

    return reply(400, { error: 'Unknown action' });
  } catch (err) {
    return reply(500, { error: err.message });
  }
};
