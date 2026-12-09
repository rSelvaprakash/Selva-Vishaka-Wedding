1. Create Supabase project
2. In Project Settings → API (or Data API / API Keys), copy the Project URL and the anon/public (publishable) key.
3. Open `config.js` and replace `YOUR-PROJECT` and `YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY` with those values.
4. In Supabase → SQL Editor → New query, paste all of `supabase-schema.sql` and run it.

## 2. Create the private admin login
1. In Supabase → Authentication → Users, add a user with your admin email and a strong password. Disable public sign-ups in Authentication settings after creating your admin account.
2. Copy that user's UUID from the Users page.
3. In SQL Editor, run this, replacing the UUID:

```sql
insert into public.admins (user_id)
values ('PASTE_AUTH_USER_UUID_HERE');
```

Only users listed in `public.admins` can read RSVP records, check in guests, or approve/hide wishes. A valid Auth account alone is not enough.

## 3. Connect Google Sheets
1. Create a Google Spreadsheet named `Selva & Vishaka Wedding Guest List`.
2. Copy the spreadsheet ID from its URL. It is the text between `/d/` and `/edit`.
3. Open https://script.google.com and create a new Apps Script project.
4. Replace the contents of `Code.gs` with the contents of `google-sheets.gs`.
5. Replace `PASTE_GOOGLE_SPREADSHEET_ID_HERE` with your spreadsheet ID.
6. Save. Choose Deploy → New deployment → Web app.
7. Set **Execute as: Me** and **Who has access: Anyone**, then Deploy and authorize it.
8. Copy the Web app URL ending in `/exec` into `GOOGLE_APPS_SCRIPT_URL` in `config.js`.

The script appends RSVP records to a `RSVPs` tab and wishes to a `Wishes` tab. It runs as your Google account; do not share the spreadsheet publicly. Because the web app endpoint is publicly callable, monitor the sheet for spam and redeploy/update the endpoint if abused. For stronger anti-abuse protection, add CAPTCHA/server-side rate limiting before public launch.

## 4. Deploy the upgraded website
1. Upload **all files in this folder** to the root of the same GitHub repository used by your Vercel project. Include `admin.html`, `admin.js`, `config.js`, `supabase-schema.sql`, `google-sheets.gs`, and this guide.
2. Commit the changes. Vercel should automatically redeploy the existing project.
3. Open the public invitation and submit a test RSVP. Confirm it appears in Supabase → Table Editor → `rsvps` and in the Google Sheet `RSVPs` tab.
4. Open `https://YOUR-DOMAIN/admin.html`, sign in with the admin email/password, and confirm the dashboard loads.

## 5. Test wishes and check-in
1. Submit a test guest wish. It is saved as pending and will not show publicly until approved.
2. In `/admin.html`, approve it. Refresh the public invitation to see it.
3. Submit an attending RSVP and keep the generated pass ID. In the dashboard's Check-in by pass ID box, enter it and choose Verify & check in.
4. The guest row should show as checked in. The QR currently encodes the unique pass ID details; manual ID verification is supported in this version. Camera scanning is not included yet.

## Data and security notes
- Public visitors can insert RSVP and wish submissions, but RLS prevents them from reading RSVP records or unapproved wishes.
- Admin reads/updates are restricted to authenticated users listed in `public.admins`.
- Do not expose service-role credentials. Keep admin password private and use a strong unique password.
- Google Sheets sync is a separate browser form submission after the Supabase insert. If the sheet sync is blocked or Apps Script is misconfigured, the authoritative RSVP still remains in Supabase; check both systems during testing.
- This starter has no CAPTCHA, duplicate-phone prevention, camera QR scanning, or email notifications. Add these before high-volume public promotion if needed.
