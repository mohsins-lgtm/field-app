-- =====================================================================
-- FIELD WORK REPORTING — database setup
-- Run this whole file ONCE on a NEW, empty Supabase project:
--   Supabase dashboard → SQL Editor → New query → paste → Run
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. PEOPLE
--    Email is the login. Phone and full name are required.
--    role: worker | supervisor (L2) | main_supervisor (L1) | admin
--    supervisor_id: who this person reports to
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  email         text not null unique check (position('@' in email) > 1),
  full_name     text not null check (length(trim(full_name)) > 0),
  phone         text not null check (phone ~ '^[0-9]{10}$'),   -- 10 digits (Indian mobile)
  role          text not null check (role in ('worker','supervisor','main_supervisor','admin')),
  supervisor_id uuid references public.profiles(id),
  village       text,
  active        boolean not null default true,
  created_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- 2. ATTENDANCE — one row per person per day (first login of the day)
-- ---------------------------------------------------------------------
create table if not exists public.attendance (
  id             bigint generated always as identity primary key,
  user_id        uuid not null references public.profiles(id) on delete cascade,
  att_date       date not null default ((now() at time zone 'Asia/Kolkata')::date),
  first_login_at timestamptz not null default now(),
  lat            double precision,
  lng            double precision,
  unique (user_id, att_date)
);

-- ---------------------------------------------------------------------
-- 3. WORK LOG ENTRIES (text, optional voice note, review and approval)
-- ---------------------------------------------------------------------
create table if not exists public.work_logs (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null references public.profiles(id) on delete cascade,
  log_date         date not null default ((now() at time zone 'Asia/Kolkata')::date),
  body             text not null default '',
  language         text not null default 'en' check (language in ('en','mr','hi')),
  input_method     text not null default 'typed' check (input_method in ('typed','voice')),
  audio_path       text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  review_status    text not null default 'pending' check (review_status in ('pending','reviewed')),
  reviewed_by      uuid references public.profiles(id),
  reviewed_at      timestamptz,
  approval_status  text not null default 'none' check (approval_status in ('none','approved','changes_requested')),
  approved_by      uuid references public.profiles(id),
  approved_at      timestamptz,
  review_comment   text
);
create index if not exists work_logs_user_date on public.work_logs (user_id, log_date);

-- ---------------------------------------------------------------------
-- 4. PHOTOS (linked to a person and a day)
-- ---------------------------------------------------------------------
create table if not exists public.photos (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.profiles(id) on delete cascade,
  log_date     date not null default ((now() at time zone 'Asia/Kolkata')::date),
  storage_path text not null,
  source       text not null default 'camera' check (source in ('camera','upload')),
  flagged      boolean not null default false,   -- gallery photo not taken today
  captured_at  timestamptz not null default now()
);
create index if not exists photos_user_date on public.photos (user_id, log_date);

-- ---------------------------------------------------------------------
-- 5. NOTIFICATIONS (one row per recipient; batch_id groups one send)
-- ---------------------------------------------------------------------
create table if not exists public.notifications (
  id           uuid primary key default gen_random_uuid(),
  batch_id     uuid not null default gen_random_uuid(),
  sender_id    uuid not null references public.profiles(id) on delete cascade,
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  message      text not null,
  created_at   timestamptz not null default now(),
  read_at      timestamptz
);
create index if not exists notifications_recipient on public.notifications (recipient_id, created_at desc);

-- =====================================================================
-- HELPER FUNCTIONS (used by the access rules below)
-- =====================================================================

-- Can the logged-in person see this person's data?
--   • yourself
--   • main supervisors and admins: everyone
--   • supervisors: the workers who report to them
create or replace function public.can_see(owner uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1
    from public.profiles me
    join public.profiles p on p.id = owner
    where me.id = auth.uid()
      and (
        owner = auth.uid()
        or me.role in ('main_supervisor','admin')
        or (me.role = 'supervisor' and p.supervisor_id = me.id)
      )
  )
$$;

-- Can the logged-in person review/approve this person's entries?
-- (Never your own entries.)
create or replace function public.can_review(owner uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select owner <> auth.uid() and public.can_see(owner)
$$;

-- Is a given day still open for adding/editing?
--   Open only on the same day (India time) and before 11:59 PM IST.
create or replace function public.is_open(d date)
returns boolean language sql stable as $$
  select (now() at time zone 'Asia/Kolkata')::date = d
     and now() < ((d + time '23:59:00') at time zone 'Asia/Kolkata')
$$;

-- =====================================================================
-- ROW LEVEL SECURITY — who may read or change what
-- (Supabase enforces these on every request, even if someone edits the app.)
-- =====================================================================
alter table public.profiles      enable row level security;
alter table public.attendance    enable row level security;
alter table public.work_logs     enable row level security;
alter table public.photos        enable row level security;
alter table public.notifications enable row level security;

-- PROFILES: read people you manage. No insert/update/delete from the app —
-- admins create and change users through the Netlify admin function.
create policy "profiles: read people I manage" on public.profiles
  for select to authenticated using (public.can_see(id));

-- ATTENDANCE: insert only your own row, only for today; read people you manage.
create policy "attendance: insert own, today only" on public.attendance
  for insert to authenticated
  with check (user_id = auth.uid() and att_date = (now() at time zone 'Asia/Kolkata')::date);
create policy "attendance: read people I manage" on public.attendance
  for select to authenticated using (public.can_see(user_id));

-- WORK LOGS
create policy "work_logs: read people I manage" on public.work_logs
  for select to authenticated using (public.can_see(user_id));
create policy "work_logs: add own, only while open" on public.work_logs
  for insert to authenticated
  with check (user_id = auth.uid() and public.is_open(log_date));
create policy "work_logs: edit own, only while open" on public.work_logs
  for update to authenticated
  using (user_id = auth.uid() and public.is_open(log_date))
  with check (user_id = auth.uid() and public.is_open(log_date));
create policy "work_logs: supervisors review and approve" on public.work_logs
  for update to authenticated
  using (public.can_review(user_id))
  with check (public.can_review(user_id));

-- PHOTOS
create policy "photos: read people I manage" on public.photos
  for select to authenticated using (public.can_see(user_id));
create policy "photos: add own, only while open" on public.photos
  for insert to authenticated
  with check (user_id = auth.uid() and public.is_open(log_date));
create policy "photos: delete own, only while open" on public.photos
  for delete to authenticated
  using (user_id = auth.uid() and public.is_open(log_date));

-- NOTIFICATIONS
create policy "notifications: leaders send to people they manage" on public.notifications
  for insert to authenticated
  with check (
    sender_id = auth.uid()
    and recipient_id <> auth.uid()
    and public.can_see(recipient_id)
    and exists (select 1 from public.profiles p
                where p.id = auth.uid() and p.role in ('supervisor','main_supervisor','admin'))
  );
create policy "notifications: read sent or received" on public.notifications
  for select to authenticated
  using (recipient_id = auth.uid() or sender_id = auth.uid());
create policy "notifications: recipient marks read" on public.notifications
  for update to authenticated
  using (recipient_id = auth.uid())
  with check (recipient_id = auth.uid());

-- =====================================================================
-- TRIGGER: protects the work content from supervisors,
-- and protects review/approval fields from the worker.
-- =====================================================================
create or replace function public.guard_work_log_update()
returns trigger language plpgsql set search_path = public as $$
begin
  if auth.uid() = old.user_id then
    -- The worker may edit their own text, but not the review/approval fields.
    if new.review_status   is distinct from old.review_status
       or new.approval_status is distinct from old.approval_status
       or new.review_comment  is distinct from old.review_comment then
      raise exception 'Only supervisors can change review or approval fields';
    end if;
  else
    -- Supervisors may change review/approval only, not the work itself.
    if new.user_id    <> old.user_id
       or new.log_date   <> old.log_date
       or new.body       <> old.body
       or new.language   <> old.language
       or new.input_method <> old.input_method
       or new.audio_path is distinct from old.audio_path then
      raise exception 'Supervisors cannot change the work content';
    end if;
    if new.review_status is distinct from old.review_status then
      new.reviewed_by := auth.uid();
      new.reviewed_at := now();
    end if;
    if new.approval_status is distinct from old.approval_status then
      new.approved_by := auth.uid();
      new.approved_at := now();
    end if;
  end if;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists work_logs_guard on public.work_logs;
create trigger work_logs_guard
  before update on public.work_logs
  for each row execute function public.guard_work_log_update();

-- =====================================================================
-- FILE STORAGE — private buckets for photos and voice notes
-- Files are stored in folders named <user-id>/<date>/<file>
-- (If you move files to OneDrive later, these buckets are not needed.)
-- =====================================================================
insert into storage.buckets (id, name, public)
values ('work-photos', 'work-photos', false),
       ('work-audio',  'work-audio',  false)
on conflict (id) do nothing;

create policy "files: upload own" on storage.objects
  for insert to authenticated
  with check (
    bucket_id in ('work-photos','work-audio')
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "files: view people I manage" on storage.objects
  for select to authenticated
  using (
    bucket_id in ('work-photos','work-audio')
    and public.can_see(((storage.foldername(name))[1])::uuid)
  );

create policy "files: delete own" on storage.objects
  for delete to authenticated
  using (
    bucket_id in ('work-photos','work-audio')
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- =====================================================================
-- FIRST ADMIN ACCOUNT (do this once, AFTER running the file above)
-- 1. Supabase → Authentication → Users → "Add user" → "Create new user"
--    Email: <your own email address>   Password: (choose one, at least 8 characters)
--    Tick "Auto Confirm User" → Create.
-- 2. Come back here and run this, replacing the email and phone:
--
-- insert into public.profiles (id, email, full_name, phone, role)
-- select id, email, 'Administrator', '9999999999', 'admin'
-- from auth.users where email = 'YOUR-EMAIL@example.com';
-- =====================================================================
