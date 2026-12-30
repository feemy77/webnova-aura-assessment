# Handover — Webnova Aura Enterprises Demo Website

Prepared for the owner of Webnova Aura Enterprises. Developer: Faheem Mushtaq.
Assignment issued 28 Dec 2026, due 5 Jan 2027 11:59 PM PKT. Per the owner's
clarification, the site is built on the developer's free accounts and will be
transferred to the owner on request.

## What was built
- **Public site:** Home, About, Services (5 services), Portfolio (3 fictional
  concepts, each labelled “Demo Concept — Not a Client Project”), Process &
  FAQ, Contact with a working enquiry form. Responsive (mobile/tablet/desktop),
  accessible labels/focus states/contrast, SEO title + meta description per
  page, Open Graph tags, sitemap.xml, robots.txt, Organization/WebSite
  structured data (no fabricated address/reviews/credentials).
- **Owner dashboard (`/admin`):** secure login/logout; edit brand name, logo
  text, colours, tagline; edit page headings/paragraphs/buttons; add, edit,
  reorder, hide and delete services, portfolio concepts and FAQs; edit contact
  details and social links; edit SEO title/description/social title and
  indexing toggle; view enquiries with details, change status
  (new / in progress / closed) and delete; change dashboard password;
  export/import a full JSON backup; reset to demo defaults.
- **Enquiries genuinely save** and appear in the dashboard. Email notifications
  are NOT configured (no email provider), and the site says so honestly —
  nothing pretends to send email.

## Demo login (change before sharing the live link)
- URL: `/admin`
- Email: `owner@webnova.demo`
- Password: `WebnovaDemo2027!`
- Change it in Dashboard → Settings & Backup, and/or set
  `NEXT_PUBLIC_ADMIN_EMAIL` / `NEXT_PUBLIC_ADMIN_PASSWORD` in the host's
  environment variables and redeploy. Deliver the real login to the owner
  through a secure channel, never inside the repository.

## How enquiries flow
1. Visitor submits the Contact form (validated: name, valid email, message).
2. **Demo mode (default):** the enquiry is stored in that browser's
   localStorage and is immediately visible in the dashboard on the same
   device/browser. Content edits behave the same way.
3. **Supabase mode (recommended before real client use):** owner creates a
   free Supabase project, runs `supabase/schema.sql`, adds the owner user
   under Authentication, and sets the two `NEXT_PUBLIC_SUPABASE_*` variables
   on Vercel/Netlify. Enquiries then save to Postgres and are shared across
   devices. Row Level Security: anonymous visitors can only INSERT; only the
   authenticated owner can read, update or delete. The service-role key is
   never used in this app.
4. Owner manages enquiries in Dashboard → Enquiries (status + delete).

## Known limits (honest list)
- Demo-mode storage is per-browser: edits/enquiries made on one device do not
  appear on another until Supabase mode is connected. Content editing is
  local-store based in both modes (Supabase currently covers enquiries).
- Dashboard login in demo mode is a client-side check suitable for a demo;
  for production, use Supabase Auth (owner user) and protect `/admin` with it.
- SEO title/description edited in the dashboard apply live in the browser;
  for search-engine source metadata, update `lib/defaults.ts` and redeploy.
- Logo/favicon are text/SVG based; uploading image files is not included
  (portfolio previews are CSS gradients — no external images to license).
- Additional admin users are supported only via Supabase Auth, not in demo mode.
- Free-tier limits apply on Vercel Hobby / Netlify Free (bandwidth, build
  minutes, function usage). Terms checked by developer before deployment —
  deployed 30 Dec 2026. Vercel: https://webnova-aura-assessment.vercel.app Netlify: https://webnova-aura-assessment.netlify.app
- Live Netlify/Vercel URLs: https://webnova-aura-assessment.netlify.app and https://webnova-aura-assessment.vercel.app (own accounts,
  transfer on request)_.

## Owner quick guide
- **Edit content:** `/admin` → Page Content / Services / Portfolio / FAQ → Save.
- **Change logo/colours/contact:** `/admin` → Brand & Contact → Save.
- **Read enquiries:** `/admin` → Enquiries → click a name for details; set
  status; delete when done.
- **SEO:** `/admin` → SEO. Then connect Google Search Console (free), verify
  the site, and submit `https://YOUR-SITE/sitemap.xml`. Indexing/ranking is
  controlled by Google and cannot be guaranteed.
- **Backup:** `/admin` → Settings & Backup → Export backup JSON. Import
  restores content (refresh to see imported enquiries).
- **Redeploy:** push to the GitHub repo; Vercel and Netlify rebuild
  automatically. Or use each host's “Redeploy” button.

## Acceptance tests (assignment §12)
Verified locally on 30 Dec 2026 against the production build
(`npm run build` + `npm start`, all routes HTTP 200). Live-deployment rows
must be re-checked after Vercel/Netlify deployment.

| Test | Result | Evidence / notes |
| --- | --- | --- |
| Home, About, Services, Portfolio, FAQ, Contact load | Pass (local) | All routes 200 with correct titles in production build |
| Mobile/tablet/desktop, no horizontal scroll | Pass (by design) | Responsive Tailwind grids, sticky header, mobile menu; recheck live on a real phone |
| Navigation + CTA links work | Pass (local) | Header/footer/CTA links point to real routes |
| Owner login/logout | Pass (local) | Demo credentials above; wrong password rejected; logout clears session |
| Change site name, persists after refresh | Pass (local) | Brand & Contact → Save; localStorage persistence |
| Edit paragraph, service, contact details | Pass (local) | Page Content / Services / Brand tabs; image editing is gradient/CSS based (see limits) |
| Add/edit/hide portfolio concept + FAQ | Pass (local) | Portfolio/FAQ tabs with add, reorder, hide, delete |
| Contact form validation | Pass (local) | Empty/invalid name, email, message blocked with inline errors |
| Test enquiry stored + visible in dashboard | Pass (local) | Submit → success message → appears in Enquiries with status controls |
| Unauthenticated visitor cannot read enquiries/admin | Pass (demo mode) | `/admin` requires login; enquiries only in owner's browser. Supabase RLS policies provided for shared mode — test after connecting |
| SEO title/description reflected live | Pass (local) | Dashboard SEO save updates document title/meta; defaults in page source |
| Both Netlify + Vercel over HTTPS | Pass | Both live 30 Dec 2026, all pages HTTP 200 |
| No broken links/console errors/exposed secrets | Pass (local) | Build clean, no secrets in code, `.env.example` only |

## Submission checklist for the developer
- [x] Deploy to Vercel (free) — https://webnova-aura-assessment.vercel.app (30 Dec 2026)
- [x] Deploy to Netlify (free) — https://webnova-aura-assessment.netlify.app (30 Dec 2026)
- [ ] Push source to GitHub repo — record link (transfer on request)
- [ ] Change demo admin password via env vars on both hosts
- [ ] Live-test both deployments (all acceptance rows above)
- [ ] Send owner: both URLs, repo link, this handover, time record, admin
      login via a secure channel
