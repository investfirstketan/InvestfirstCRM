# Invest First CRM

Single-page CRM for Invest First, ready to deploy on Vercel.

## Files
- `index.html` – the CRM app
- `middleware.js` – site-wide password gate (nobody can open the site without it)
- `vercel.json` – security headers, keeps the site out of Google
- `robots.txt` – tells search engines not to index

## Deploy on Vercel
1. In Vercel, click **Add New → Project** and import this GitHub repo. Leave all settings as they are.
2. Before (or right after) the first deploy, go to **Settings → Environment Variables** and add:
   - `CRM_USER` – a username for the site gate
   - `CRM_PASSWORD` – a strong password (12+ characters)
3. Go to **Deployments**, click **⋯ → Redeploy** on the latest one.
4. Open the site. Your browser should ask for a username and password first. Then the CRM's own login appears.

## Important: where data is stored
All CRM data (leads, clients, users) is saved **in the browser** (localStorage) on each device.
- Data is not shared between devices or team members.
- Clearing browser data deletes it. Use **Settings → Backup & restore** to download a backup regularly.
- For a real shared team CRM, the data needs to move to a database (e.g. Supabase).
