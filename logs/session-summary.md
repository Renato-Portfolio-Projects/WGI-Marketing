# Session Summary
Last updated: 2026-05-02

## Current Project State
MVP build complete, styled, and technically polished. All pages functional, building cleanly, zero TS errors. Contact form fully wired with validation, spam filtering, inquiry routing, and reCAPTCHA. Figma V1 design applied. Accessibility gaps closed. LocalBusiness JSON-LD schema live. Site is technically ready to deploy — blocked only on visual identity (rebrand), favicon, og:image, domain confirmation, and business emails.

**Next session focus: Rebrand.** Renato is working on color direction in Figma. Come back with a palette and the full site will be reskinned in one pass.

---

## Tech Stack
- Next.js 16 (App Router) · React 19 · Tailwind CSS v4
- Fonts: Inter (body), DM Serif Display (script accent via CSS variable `--font-dancing` → `--font-script`)
- Hosting: Vercel (not yet deployed)
- Forms: Formspree — 3 active endpoints, routing live
- Form validation: `lib/contactValidation.ts` — disposable-email blocklist, profanity filter, inquiry routing
- Spam protection: Google reCAPTCHA v2 checkbox — script loaded via `next/script` lazyOnload in `layout.tsx`
- SEO: LocalBusiness JSON-LD (ProfessionalService schema) in root layout; sitemap.xml + robots.txt auto-generated

---

## Pages Built
| Page | Route | Status |
|------|-------|--------|
| Home | `/` | Complete — carousel, all sections styled |
| Services | `/services` | Complete — accordion layout |
| Contact | `/contact` | Complete — form wired, validation + reCAPTCHA live |
| Privacy Policy | `/privacy` | Complete |
| Terms of Service | `/terms` | Complete |

---

## Components Built
- `Navbar` — sticky top-0, three-dot brand mark, logo, nav links, active state, mobile hamburger (aria-expanded wired)
- `Footer` — dark brand-deep bg, centered, three-dot mark, tagline, Privacy + Terms links
- `ServicesCarousel` — client component, home page "What We Do" section
- `ServicesAccordion` — client component, services page expandable list
- `ContactForm` — client component extracted from contact page so page.tsx can export metadata

---

## Home Page Sections (in order)
1. **Hero** — dark gradient, blur orbs (opacity-5), Ottawa location pill badge, h1 ("Meta advertising for Ottawa small businesses") + DM Serif Display tagline ("Because We Get It"), Get Started button with sliding chevron
2. **Who This Is For** — white bg, 3 numbered brand-light cards, script tagline below
3. **What We Do** — ServicesCarousel (brand-light bg): 3-card carousel (prev/active/next), arrows, dot indicators, title + 1-sentence per service, "See All Services" CTA. No details panel — full detail on /services.
4. **Why WGI Marketing** — white bg, 4 dark cards + 1 full-width communication card
5. **Start With Something Free** — dark gradient, animated badge-pop pill badge ("✦ No Cost · No Commitment · Zero Obligation ✦"), frosted glass cards
6. **The Team** — white bg, Renato card (brand-light, headshot placeholder + bio + attribution), Dean card (white, w-[120px] Dean4.jpg profile, "(Beanzers)" nickname)
7. **Final CTA** — dark brand-deep, py-12 (compact)

---

## Services Page
- Header: dark gradient
- Body: `bg-gradient-to-b from-brand-light/30 to-white` — ServicesAccordion component
  - "Included With Every Paid Service" banner: dark brand-deep bg, check icon, bounce-in animation
  - 5 expandable accordion cards (title + short desc + chevron; expands to bullets + outcome)
  - Free Meta Business Audit: standalone border-l-4 card with "Free" badge + direct CTA link
- CTA footer: dark brand-deep

---

## Contact Form — Field Order & Validation
Fields: Name → Email → Phone (optional) → Inquiry Type → Message → reCAPTCHA → Submit
- `lib/contactValidation.ts` governs all validation logic
- Profanity filter on name field only
- Disposable/throwaway email blocklist (50+ domains)
- Inquiry Type routes to separate Formspree endpoints:
  - Advertising & Consultation → `mwvykznb`
  - Support Inquiries → `xzdobwqq`
  - Meta Support Tickets & Account Retrieval → `xeenqdwb`
- reCAPTCHA v2 checkbox (site key: `6Lep2tQsAAAAAE2igRvQE9esp8n6dSAjq3ogYgDq`) — validated client-side before Formspree fetch; widget resets on successful submission
- Form logic lives in `app/contact/ContactForm.tsx` (client component); `app/contact/page.tsx` is a server wrapper that exports page metadata

---

## Sitemap & SEO
- `app/sitemap.ts` — auto-generates `/sitemap.xml`
- `app/robots.ts` — auto-generates `/robots.txt`
- Open Graph + Twitter card metadata in `app/layout.tsx` (Twitter card: `summary_large_image`)
- `metadataBase` set to `https://wgimarketing.ca`
- LocalBusiness JSON-LD (`ProfessionalService`) in root layout — name, url, areaServed (Ottawa), address, founder, knowsAbout
- Contact page has dedicated metadata title + description
- Services page has dedicated metadata title + description
- 3 TODO placeholders to update before deploy: `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`

---

## Services Page — Rollback Map
| Commit | What it contains |
|--------|-----------------|
| `b215af9` | Original stacked service blocks (MVP) |
| `79c2f49` | SVG icon grid with hover cards |
| `8592ac3` | Isometric cube map |
| `0446c24` | Hexagonal honeycomb |
| `ac369f9` | Two-column typographic list |
| Current | Accordion (ServicesAccordion.tsx) |

---

## Dean Photos (/public)
| File | Status | Notes |
|------|--------|-------|
| Dean1.jpg | Available | Dean curled on couch, side-facing |
| Dean2.jpg | Available | Dean curled on couch, facing camera |
| Dean3.jpg | Not used | Contains a person — excluded |
| Dean4.jpg | **Active — profile photo** | Full face, frisbee, great expression |
| Dean5.jpg | Available | Dean on couch, full body |

Background removal needed (suggest remove.bg) before Dean1/2/5 can be used as background accents cleanly.

---

## Before Going Live (Hard Requirements)
1. **Favicon** — swap `app/favicon.ico` once WGI Marketing logo is designed
2. **og:image** — 1200×630 branded graphic in `/public/`, referenced in `layout.tsx` metadata; design alongside rebrand
3. **Domain** — confirm `wgimarketing.ca` and update 3 TODO placeholders in: `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`
4. **Business emails** — replace `renatohb40@gmail.com` in `app/contact/ContactForm.tsx` (error fallback) and `app/terms/page.tsx`
5. **reCAPTCHA domain** — add `wgimarketing.ca` to allowed domains in reCAPTCHA admin console; add `localhost` for local dev
6. **Deploy to Vercel**

---

## Files to Know
| File | Purpose |
|------|---------|
| `lib/contactValidation.ts` | All form validation, email blocklist, inquiry options, Formspree endpoints |
| `app/contact/page.tsx` | Contact page — server component, exports metadata, renders ContactForm |
| `app/contact/ContactForm.tsx` | Contact form — client component with all state, validation, and Formspree logic |
| `app/page.tsx` | Home page — most complex file, imports Image + ServicesCarousel |
| `app/services/page.tsx` | Services page — server component, imports ServicesAccordion |
| `components/ServicesCarousel.tsx` | Home page "What We Do" carousel — client component |
| `components/ServicesAccordion.tsx` | Services page accordion — client component |
| `components/Navbar.tsx` | Sticky nav with brand dots — client component |
| `components/Footer.tsx` | Dark footer with tagline |
| `app/globals.css` | Tailwind v4 @theme, all animations (gated behind prefers-reduced-motion) |
| `app/layout.tsx` | Root layout — fonts, OG metadata, JSON-LD schema, reCAPTCHA script |
| `app/sitemap.ts` | Sitemap — update baseUrl before deploy |
| `app/robots.ts` | Robots — update baseUrl before deploy |
| `SiteUpdateNeeds.md` | Running list of all pending improvements, fixes, and ideas — update this as things come up |
| `tsconfig.json` | FigmaSiteDesignV1 excluded from TS compilation |
| `FigmaSiteDesignV1/` | Figma reference export — do not modify |
