# Selvaprakash & Vishaka Priyadharshini — Wedding Invitation

Mobile-first wedding invitation plus optional central guest-management integration.

## Website files
- `index.html`, `styles.css`, `app.js` — public invitation
- `config.js` — Supabase and Google Apps Script public configuration placeholders
- `admin.html`, `admin.js` — private authenticated dashboard (`/admin.html`)
- `supabase-schema.sql` — database tables and row-level security policies
- `google-sheets.gs` — Google Apps Script endpoint for RSVP and wish sheet rows
- `SETUP-GUIDE.md` — full setup and deployment instructions

## Setup
Follow `SETUP-GUIDE.md` before accepting real guest submissions. Until `config.js` is configured and the Supabase schema/admin user are created, online RSVP submission will show that setup is incomplete.

## Current event details
Date: Wednesday, 20 January 2027.
Venue: Akilandeshwari Thirumana Mahal (Kalai Mahal A/C), Manapparai, Tamil Nadu, India.
Groom: R. Selvaprakash, MCA — Team Lead, Sancy Berhad, Malaysia.
Bride: R. Vishakapriyadharshini, MSc CS — Software Engineer, Tata Consultancy Services, Chennai.

## Important
The countdown still uses 9:30 AM IST as a provisional time; confirm the final ceremony time before sharing. Previous localStorage demo submissions are not migrated. See `SETUP-GUIDE.md` for security and test steps.
