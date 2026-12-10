# Field Work Reporting App — Setup Guide

About 2–3 hours the first time. No coding is needed. Work through the steps in order.

| Step | What | Time |
|---|---|---|
| 1 | Create the database (Supabase, free) | 15 min |
| 2 | Create the tables | 2 min |
| 3 | Lock down sign-ups | 2 min |
| 4 | Connect the app to the database (`config.js`) | 2 min |
| 5 | Create the first admin | 5 min |
| 6 | Set up OneDrive storage (Microsoft 365) | 40 min |
| 7 | Put the app online (GitHub + Netlify, free) | 20 min |
| 8 | Add users (one at a time or by CSV file) | 30 min |
| 9 | Install on phones | 10 min |

---

## What the app does

| Feature | How it works |
|---|---|
| Login | **Email + password.** Accounts are created by an admin. Sign-ups are switched off. |
| Required details | **Full name, email and phone (10 digits)** for every person. |
| Screen language | **English by default.** Switch to **मराठी** or **हिन्दी** with the box at the top right. The choice is remembered on that phone. |
| Attendance | Recorded the first time a person opens or signs in each day. |
| Daily work log | Today only. Typed text, or voice (speech converted to text in Marathi, Hindi or English), with the voice recording saved too. |
| Locking | Entries and photos close at **11:59 PM IST**. The database enforces this. |
| Photos | Camera photos are stamped with name, village, date and time. Gallery uploads are marked. Max 3 per day (setting). |
| Storage | Photos and voice notes are saved to **OneDrive** (your Microsoft 365). Records stay in the database. |
| Monthly report | Choose person and month → **Save as PDF / Print** → choose *Save as PDF*. |
| Supervisors | Daily team view; optional mark-reviewed, approve, request-changes. |
| Notifications | Send to selected people or the whole team. |
| Excel | **Download Excel** for a month. Import into Google Sheets with *File → Import*. |
| Offline (partly) | Text entries and attendance wait on the phone and are sent when internet returns. Photos and voice notes need internet. |

### Roles

| Role | Sees | Can do |
|---|---|---|
| Field worker | Own data | Log work, photos, voice, own monthly report |
| Supervisor | Own team | Team daily view, review/approve, notify, Excel, reports |
| Main supervisor | Everyone | Same, for everyone |
| Admin | Everyone | Same, plus create/deactivate users and reset passwords |

### About email addresses for the team

Each person needs an email address to log in. **It does not need a paid Microsoft 365 licence.** A free address (for example from Outlook.com or Gmail) works. The app never sends email to them; an admin resets passwords. A Microsoft 365 licence is needed only for the one storage account in Step 6.

---

## Step 1 — Create the database (Supabase, free)

1. Go to **supabase.com** → sign up → **New project**.
2. Name it (e.g. `field-work`), set a **database password** (write it down), choose a region near India (for example *Mumbai*).
3. Wait 1–2 minutes.

## Step 2 — Create the tables

1. Left menu → **SQL Editor** → **New query**.
2. Open `supabase/schema.sql`, copy **everything**, paste, click **Run**. Expect "Success".
3. Run it once only, on the new project.

## Step 3 — Lock down sign-ups

1. Left menu → **Authentication** → **Sign In / Providers** (or **Providers → Email**).
2. Turn **off** "Allow new users to sign up".
3. Turn **off** "Confirm email". Admins create accounts, so no confirmation email is needed.
   (Menu names can change; look for the matching switch.)

## Step 4 — Connect the app to the database

1. Left menu → **Project Settings** → **API**.
2. Copy the **Project URL**, the **anon public** key, and the **service_role** key (keep this one private).
3. Open `config.js`. Replace the two **CHANGE ME** lines with the Project URL and the **anon** key. Save.

> ⚠️ The **service_role** key never goes into `config.js`. It goes only into Netlify (Step 7).

## Step 5 — Create the first admin

1. Supabase → **Authentication** → **Users** → **Add user** → **Create new user**.
   - Email: **your own email address**
   - Password: at least 8 characters
   - Tick **Auto Confirm User** → **Create user**.
2. Back in **SQL Editor → New query**, run this, replacing the email:

```sql
insert into public.profiles (id, email, full_name, phone, role)
select id, email, 'Administrator', '9999999999', 'admin'
from auth.users where email = 'YOUR-EMAIL@example.com';
```

## Step 6 — Set up OneDrive storage (Microsoft 365)

Photos and voice notes will live in one OneDrive folder, `FieldWork`, in a storage account you create for this purpose. The app signs in to Microsoft as an app, not as a person, so nobody's password is stored.

**You need:** a Microsoft 365 business account and the role **Application Administrator** (or **Global Administrator**) in that account. If you don't have it, ask your IT administrator to do steps 6.2–6.4.

**6.1 Create a storage account.** In the Microsoft 365 admin centre (admin.microsoft.com) → **Users → Active users → Add a user**. Name it `fieldwork.storage`. Give it a **Microsoft 365 licence that includes OneDrive**. Sign in once with it, so its OneDrive is created. Write down its full address (for example `fieldwork.storage@yourcompany.com`). This is `MS_STORAGE_USER`.

**6.2 Register the app.** Go to **entra.microsoft.com** → **Applications → App registrations → New registration**.
- Name: `FieldWork Storage`
- Supported account types: *Accounts in this organizational directory only*
- Click **Register**.
- On the overview page, copy the **Application (client) ID** → this is `MS_CLIENT_ID`.
- Copy the **Directory (tenant) ID** → this is `MS_TENANT_ID`.

**6.3 Give the app permission to use files.** In the app → **API permissions → Add a permission → Microsoft Graph → Application permissions → `Files.ReadWrite.All` → Add**. Then click **Grant admin consent for [your organisation]** and confirm. The status should show a green tick.

> Security note: `Files.ReadWrite.All` lets this app reach files across the whole Microsoft 365 account. Keep the client secret private, and ask your IT team whether they want the narrower *Sites.Selected* permission on a dedicated SharePoint site. The app works the same either way.

**6.4 Create a secret key.** In the app → **Certificates & secrets → New client secret** → description `netlify`, expiry 24 months → **Add**. **Copy the Value immediately** (it is shown only once) → this is `MS_CLIENT_SECRET`. Put a reminder in your calendar to renew it before it expires; otherwise uploads stop.

## Step 7 — Put the app online (GitHub + Netlify, free)

1. **github.com** → sign up → **New repository** → name `field-app` → **Create repository**.
2. Click **uploading an existing file**, drag in **all** files and folders from this project (keep `netlify` and `supabase`). Click **Commit changes**.
3. **netlify.com** → sign up with GitHub → **Add new site** → **Import an existing project** → **GitHub** → `field-app`.
4. Leave build settings as they are (no build command; publish folder `.`). Click **Deploy**.
5. Netlify → **Site configuration → Environment variables**. Add each of these:

| Key | Value |
|---|---|
| `SUPABASE_URL` | Project URL (Step 4) |
| `SUPABASE_ANON_KEY` | anon public key (Step 4) |
| `SUPABASE_SERVICE_ROLE_KEY` | service_role key (Step 4) |
| `MS_TENANT_ID` | Directory (tenant) ID (Step 6.2) |
| `MS_CLIENT_ID` | Application (client) ID (Step 6.2) |
| `MS_CLIENT_SECRET` | the secret Value (Step 6.4) |
| `MS_STORAGE_USER` | `fieldwork.storage@yourcompany.com` (Step 6.1) |
| `ONEDRIVE_ROOT` | `FieldWork` (optional; this is the default) |

6. Netlify → **Deploys** → **Trigger deploy** → **Deploy site**, so the settings take effect.
7. Open your address (for example `https://something.netlify.app`) and sign in as the admin.

## Step 8 — Add users

Open **Users** in the app. Two ways:

**A. One at a time:** fill the form. Full name, email and phone are required.

**B. Many at once (CSV):**
1. Click **Download template**. Open it in Excel.
2. One row per person:

| Column | Required? | Notes |
|---|---|---|
| `full_name` | Yes | |
| `email` | Yes | This is the login. Must be unique. |
| `phone` | Yes | 10 digits. Spaces, dashes and +91 are removed automatically. |
| `role` | No (defaults to worker) | `worker`, `supervisor`, `main_supervisor` or `admin` |
| `reports_to_email` | No | Email of the person's supervisor. That person must already exist, or be in the same file. |
| `village` | No | |
| `password` | No | At least 8 characters. Leave blank to generate one. |

3. Save as **CSV** (Excel: *Save as → CSV UTF-8*).
4. In the app, click **Choose CSV file**. Every row is checked; fix any errors and re-upload if needed.
5. Click **Create N users**. Main supervisors are created first, then supervisors, then workers.
6. Download the **results file**. It shows what succeeded and any generated passwords. **It contains passwords: share them privately and delete the file.**

Build the hierarchy in this order: main supervisors → supervisors → workers.

## Step 9 — Install on each phone (Android)

1. Open the app address in **Chrome** and sign in.
2. Chrome menu (⋮) → **Add to Home screen**.
3. Allow **Camera**, **Microphone** and (optionally) **Location**.
4. To change language, use the box at the top right: English, मराठी or हिन्दी.

---

## How to use it (short version for workers)

- **Every morning:** open the app and sign in. Attendance is recorded.
- **During the day:** choose the language you are speaking, type or tap **Start voice**, then **Stop recording** and **Save entry**.
- **Photos:** **Take photo**. It is stamped automatically.
- **Before 11:59 PM:** finish today's entries. After that they are locked.
- **Month end:** **Monthly report** → choose the month → **Save as PDF / Print**.

## Known limits

1. **Speech-to-text** uses the browser's built-in recognition. It needs internet on Android Chrome and works best with clear speech. Bhashini can replace it later.
2. **Voice notes:** keep each under about 10 minutes (the 4 MB limit per file). Photos are compressed to well under this.
3. **Photo stamps are added in the phone browser.** They discourage casual editing but are not tamper-proof.
4. **Attendance is marked when the app is opened** (once per day).
5. **Google Sheets is not updated automatically.** Use Download Excel and import it.
6. **Translations** were written for this app and should be checked by native speakers before rollout.
7. **Data protection:** under India's Digital Personal Data Protection Act, 2023, get a legal review of consent for location and voice data, and set a retention period. This guide does not replace legal advice.
8. **Storage is not tested against your live Microsoft account yet.** Run a test first (below).
9. **Folder names in OneDrive use user ID codes** (for example `photos/3f2a.../2026-12-10/...`), so admins browsing OneDrive directly will see codes, not names. Use the app to find people's files.

## Test before rollout

1. Sign in as the admin. Create one test worker (use your own email).
2. Sign in as that worker. Add an entry and take a photo.
3. In OneDrive (signed in as the storage account), open the `FieldWork` folder. The photo should appear there.
4. Open the monthly report. The photo should show. If it doesn't, check Netlify → **Functions** → `storage` for an error message.
5. Delete the test entries and users when done.

## Troubleshooting

| Problem | Fix |
|---|---|
| "Wrong email or password" | Check the email and password. An admin can reset the password. |
| "Could not connect" | Check internet. |
| Photo won't save; message says "Storage not set up" | Netlify → Environment variables: check all Microsoft keys, then **Trigger deploy**. |
| "Microsoft sign-in failed" | Check `MS_TENANT_ID`, `MS_CLIENT_ID` and that the secret has not expired (Step 6.4). |
| "OneDrive upload failed (403)" | Admin consent (Step 6.3) is missing, or the storage account has no OneDrive licence. |
| Photos don't appear in the report | Netlify → Functions → `storage` → logs for the error. |
| CSV rows show errors | Read each row's message, correct the CSV, re-upload. |
| Entry not saved after 11:59 PM | Expected. The day is closed. |

---

## Files in this project

| File | What it is |
|---|---|
| `config.js` | Your two Supabase settings, default language, and storage choice (`onedrive`). |
| `index.html`, `app.js`, `styles.css` | The app. `app.js` holds all English, मराठी and हिन्दी text. |
| `sw.js`, `manifest.json` | Lets the app open offline and install on the phone. |
| `supabase/schema.sql` | Database tables and security rules. Run once. |
| `netlify/functions/admin-users.js` | Admin helper: create users, activate/deactivate, reset passwords. |
| `netlify/functions/storage.js` | Saves and retrieves photos and voice notes in OneDrive. |
| `netlify.toml` | Tells Netlify where the functions are. |
