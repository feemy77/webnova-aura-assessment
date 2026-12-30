# Webnova Aura Enterprises — Agency Website + Owner Dashboard (Demo)

A complete, responsive agency website with a working owner dashboard, built for the
Webnova Aura Enterprises developer assessment. Zero-budget: runs on free hosting
(Vercel Hobby / Netlify Free), no paid services, no secrets in code.

**Live URLs (fill in after deployment):**
- Vercel: _to be added (…vercel.app)_
- Netlify: _to be added (…netlify.app)_

## Stack
- Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS 3
- Optional Supabase (free tier) for shared enquiry storage; works without it
- No external images/fonts — CSS/SVG only, so nothing to license and pages load fast

## Pages
Home · About · Services (5) · Portfolio (3 demo concepts, each labelled
“Demo Concept — Not a Client Project”) · Process & FAQ · Contact (working
enquiry form) · Owner dashboard at `/admin`

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
npm start          # serve the production build
```
No environment variables are required for the demo. See `.env.example` for the
optional ones (site URL, admin login, Supabase).

## Owner dashboard
Go to `/admin` and log in (demo credentials are in `HANDOVER.md` — change them
before sharing the live link). The owner can edit brand/contact details, page
content, services, portfolio concepts, FAQs and SEO settings, and manage
enquiries (view, status new/in-progress/closed, delete). Edits appear on the
public pages immediately and persist after refresh.

### How storage works
- **Demo mode (default):** content edits + enquiries persist in the browser's
  localStorage on that device. Zero setup, works on both free hosts.
- **Supabase mode (recommended for real use):** create a free Supabase project
  in the owner's account, run `supabase/schema.sql`, set
  `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` on the host.
  Enquiries then save to Postgres with Row Level Security (public can only
  insert; only the authenticated owner can read/update/delete).
  Never put the service-role key in this app.

## Deploy — Vercel (free)
1. Push this folder to a GitHub repository (developer's account; transfer to
   the owner on request, per the owner's clarification).
2. vercel.com → Add New → Project → import the repo. Framework preset:
   Next.js (auto-detected). No build settings to change.
3. (Optional) Settings → Environment Variables: add the variables from
   `.env.example` (at minimum change the admin password).
4. Deploy. Record the `…vercel.app` URL above and set `NEXT_PUBLIC_SITE_URL`
   to it, then redeploy once so sitemap/robots use the real URL.

## Deploy — Netlify (free)
1. app.netlify.com → Add new site → Import an existing project → same repo.
2. `netlify.toml` in this repo already sets the build command and the Next.js
   runtime plugin. No other settings needed.
3. (Optional) Site configuration → Environment variables: same variables as above.
4. Deploy. Record the `…netlify.app` URL above.

> Before deploying, check the current Vercel Hobby / Netlify Free terms for
> this use and note the date checked in `HANDOVER.md`. Do not add a payment
> card or enable paid add-ons/trials.

## Transfer to the owner
- GitHub: repo Settings → Transfer ownership to the owner's account (or add the
  owner as admin), then the owner reconnects Vercel/Netlify to the repo.
- Vercel/Netlify: either transfer the projects (team/account transfer) or the
  owner re-imports the transferred repo into their own free accounts — same
  steps as above, a few minutes each.
- Supabase (if used): the project should live in the owner's account from the
  start; share the schema + env setup, never the service-role key.
- Hand over the admin login through a secure channel (not in the repo), and
  have the owner change the password immediately.

## Project structure
```
app/            routes (pages, sitemap, robots, layout, SEO metadata)
components/     Chrome (header/footer), Views (public pages), Admin (dashboard)
lib/            types, default demo content, store (local/Supabase), supabase client
supabase/       schema.sql with Row Level Security policies
public/         favicon.svg
HANDOVER.md     owner instructions, demo login, limits, acceptance tests
TIME-RECORD.md  honest session log
```

## Asset licences
No stock photos, templates, plugins or icon packs. All visuals are CSS
gradients and inline SVG created for this project. Dependencies are open
source (Next.js, React, Tailwind CSS, Supabase JS client — MIT licences).
