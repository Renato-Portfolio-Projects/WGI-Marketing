# Session Summary
Last updated: 2026-05-01

## Current Project State
MVP build complete. All pages functional, building cleanly, and passing zero errors. Contact form is fully wired with validation, spam filtering, and per-inquiry routing. The site is in a deployable state pending favicon and a domain being confirmed.

## Tech Stack
- Next.js 16 (App Router) · React 19 · Tailwind CSS v4
- Fonts: Inter (body), Satisfy (script accent via CSS variable `--font-dancing` → `--font-script`)
- Hosting: Vercel (not yet deployed)
- Forms: Formspree — 3 active endpoints, routing live
- Form validation: `lib/contactValidation.ts` — disposable-email blocklist, profanity filter, inquiry routing

## Pages Built
| Page | Route | Status |
|------|-------|--------|
| Home | `/` | Complete |
| Services | `/services` | Complete |
| Contact | `/contact` | Complete — form wired, validation live |
| Privacy Policy | `/privacy` | Complete |
| Terms of Service | `/terms` | Complete |

## Components Built
- `Navbar` — logo, nav links, active state, mobile hamburger
- `Footer` — light gray, compact, Privacy + Terms links

## Home Page Sections (in order)
1. Hero — gradient, "Because We Get It" in Satisfy font, fade-in animation
2. Who This Is For — 3 cards with numbered labels, hover lift, script tagline below
3. What We Do — 3 numbered cards with top accent border
4. Why WGI Marketing — white bg, 4 dark cards + 1 full-width communication card (sm:col-span-2)
5. Start With Something Free — gradient, frosted glass cards
6. The Team — Renato bio card + Dean card (Chief Morale Officer, 🐾 photo placeholder)
7. Final CTA

## Contact Form — Field Order & Validation
Fields: Name → Email → Phone (optional) → Inquiry Type → Message
- `lib/contactValidation.ts` governs all validation logic — single file to update
- Profanity filter on name field only (pattern list)
- Disposable/throwaway email blocklist (50+ domains) — all legitimate emails pass freely
- Format validation via regex + domain structure check
- Inquiry Type routes to separate Formspree endpoints:
  - Advertising & Consultation → `mwvykznb`
  - Support Inquiries → `xzdobwqq`
  - Meta Support Tickets & Account Retrieval → `xeenqdwb`

## Sitemap & SEO
- `app/sitemap.ts` — auto-generates `/sitemap.xml` for all 5 pages
- `app/robots.ts` — auto-generates `/robots.txt`
- Open Graph metadata in `app/layout.tsx` (title, description, og:url, og:siteName, Twitter card)
- `metadataBase` set to `https://wgimarketing.ca` (placeholder — 3 TODO comments to update before deploy)
- No og:image yet — no branded graphic exists

## Pending Items (in priority order)

### Before going live
1. **Favicon** — swap `app/favicon.ico` once WGI Marketing logo is designed
2. **og:image** — a 1200×630 branded graphic in `/public/` and referenced in layout.tsx metadata
3. **Domain** — confirm `wgimarketing.ca` and update the 3 TODO placeholders in: `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`
4. **Business emails** — replace `renatohb40@gmail.com` in `app/contact/page.tsx` (error fallback) and `app/terms/page.tsx` (contact section) once dedicated emails are set up. Formspree routing is already wired — no further code change needed there.
5. **Deploy to Vercel** — project is otherwise ready

### Nice to have
6. **Dean's photo** — in `app/page.tsx` The Team section, swap the `🐾` placeholder `<div>` for `<img src="/dean.jpg" ... />` when photo is available (comment marks the exact spot)
7. **Founder photo** — About section is text-only; a two-column layout with headshot can be added when a photo is taken
8. **Social media links** — add to Footer and Contact success message once LinkedIn/Facebook/Instagram accounts are created; Footer already has the right structure for icon links
9. **Testimonials** — first client testimonial would meaningfully improve conversion; the "Why WGI" section is the natural home

## Files to Know
| File | Purpose |
|------|---------|
| `lib/contactValidation.ts` | All form validation, email blocklist, inquiry options, Formspree endpoints |
| `app/contact/page.tsx` | Contact form — client component |
| `app/page.tsx` | Home page — most complex file (~300 lines) |
| `app/services/page.tsx` | Services list with "Always Included" callout |
| `app/globals.css` | Tailwind v4 @theme block — all brand color tokens and custom fonts |
| `app/layout.tsx` | Root layout, metadata, font injection |
| `app/sitemap.ts` | Sitemap — update `baseUrl` before deploy |
| `app/robots.ts` | Robots — update `baseUrl` before deploy |
