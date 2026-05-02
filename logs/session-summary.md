# Session Summary
Last updated: 2026-05-01

## Current Project State
MVP build complete and significantly styled. All pages functional, building cleanly, zero TS errors. Contact form fully wired with validation, spam filtering, and per-inquiry routing. Figma design V1 applied. Site is in a deployable state pending favicon, og:image, and domain confirmation.

## Tech Stack
- Next.js 16 (App Router) · React 19 · Tailwind CSS v4
- Fonts: Inter (body), DM Serif Display (script accent via CSS variable `--font-dancing` → `--font-script`)
- Hosting: Vercel (not yet deployed)
- Forms: Formspree — 3 active endpoints, routing live
- Form validation: `lib/contactValidation.ts` — disposable-email blocklist, profanity filter, inquiry routing
- Spam protection: Google reCAPTCHA v2 checkbox — script loaded via next/script lazyOnload in layout.tsx

## Pages Built
| Page | Route | Status |
|------|-------|--------|
| Home | `/` | Complete — carousel, all sections styled |
| Services | `/services` | Complete — accordion layout |
| Contact | `/contact` | Complete — form wired, validation live |
| Privacy Policy | `/privacy` | Complete |
| Terms of Service | `/terms` | Complete |

## Components Built
- `Navbar` — sticky top-0, three-dot brand mark, logo, nav links, active state, mobile hamburger
- `Footer` — dark brand-deep bg, centered, three-dot mark, tagline, Privacy + Terms links
- `ServicesCarousel` — client component, home page "What We Do" section
- `ServicesAccordion` — client component, services page expandable list

## Home Page Sections (in order)
1. **Hero** — dark gradient, blur orbs (opacity-5), Ottawa location pill badge, h1 + DM Serif Display tagline, Get Started button with sliding chevron
2. **Who This Is For** — white bg, 3 numbered brand-light cards, script tagline below
3. **What We Do** — ServicesCarousel (brand-light bg): 3-card carousel (prev/active/next), arrows, dot indicators, title + 1-sentence per service, "See All Services" CTA. No details panel — full detail on /services.
4. **Why WGI Marketing** — white bg, 4 dark cards + 1 full-width communication card
5. **Start With Something Free** — dark gradient, animated badge-pop pill badge ("✦ No Cost · No Commitment · Zero Obligation ✦"), frosted glass cards
6. **The Team** — white bg, Renato card (brand-light, headshot placeholder + bio + attribution), Dean card (white, w-[120px] Dean4.jpg profile, "(Beanzers)" nickname)
7. **Final CTA** — dark brand-deep, py-12 (compact)

## Services Page
- Header: dark gradient
- Body: `bg-gradient-to-b from-brand-light/30 to-white` — ServicesAccordion component
  - "Included With Every Paid Service" banner: dark brand-deep bg, check icon, bounce-in animation
  - 5 expandable accordion cards (title + short desc + chevron; expands to bullets + outcome)
  - Free Meta Business Audit: standalone border-l-4 card with "Free" badge + direct CTA link
- CTA footer: dark brand-deep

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

## Sitemap & SEO
- `app/sitemap.ts` — auto-generates `/sitemap.xml`
- `app/robots.ts` — auto-generates `/robots.txt`
- Open Graph metadata in `app/layout.tsx`
- `metadataBase` set to `https://wgimarketing.ca` (3 TODO placeholders to update before deploy)

## Services Page — Rollback Map
| Commit | What it contains |
|--------|-----------------|
| `b215af9` | Original stacked service blocks (MVP) |
| `79c2f49` | SVG icon grid with hover cards |
| `8592ac3` | Isometric cube map |
| `0446c24` | Hexagonal honeycomb |
| `ac369f9` | Two-column typographic list |
| Current | Accordion (ServicesAccordion.tsx) |

## Dean Photos (/public)
| File | Status | Notes |
|------|--------|-------|
| Dean1.jpg | Available | Dean curled on couch, side-facing |
| Dean2.jpg | Available | Dean curled on couch, facing camera |
| Dean3.jpg | Not used | Contains a person — excluded |
| Dean4.jpg | **Active — profile photo** | Full face, frisbee, great expression |
| Dean5.jpg | Available | Dean on couch, full body |

Background removal needed (suggest remove.bg) before Dean1/2/5 can be used as background accents cleanly.

## Pending Items (in priority order)

### Before going live
1. **Favicon** — swap `app/favicon.ico` once WGI Marketing logo is designed
2. **og:image** — a 1200×630 branded graphic in `/public/` and referenced in layout.tsx metadata
3. **Domain** — confirm `wgimarketing.ca` and update 3 TODO placeholders in: `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`
4. **Business emails** — replace `renatohb40@gmail.com` in `app/contact/page.tsx` (error fallback) and `app/terms/page.tsx` once dedicated emails set up
5. **reCAPTCHA domain** — add `wgimarketing.ca` to allowed domains in the reCAPTCHA admin console before going live (localhost already needed for local dev)
6. **Deploy to Vercel**

### Nice to have
6. **Renato headshot** — placeholder in Team section; swap with `<Image src="/renato.jpg" ... />` when taken. Comment marks the exact location in app/page.tsx.
7. **Dean's photo (background)** — once remove.bg used on Dean1/2/5 to get transparent PNGs, these can be used as tasteful faded background accents in the Team section
8. **Dean mascot avatar** — a tiny transparent-bg Dean PNG can be used as a hover mascot on text cards (cursor follower or hover pop-up). Doable in React/CSS, blocked only by having a clean transparent PNG.
9. **Dean's "Chief Morale Officer" marketing** — relate Dean to ads in marketing materials per WebsiteStyle.md notes
10. **Social media links** — Footer and Contact success message once LinkedIn/Facebook/Instagram created
11. **Testimonials** — first client testimonial; "Why WGI" section is the natural home

## Files to Know
| File | Purpose |
|------|---------|
| `lib/contactValidation.ts` | All form validation, email blocklist, inquiry options, Formspree endpoints |
| `app/contact/page.tsx` | Contact form — client component |
| `app/page.tsx` | Home page — most complex file (~290 lines), imports Image + ServicesCarousel |
| `app/services/page.tsx` | Services page — server component, imports ServicesAccordion |
| `components/ServicesCarousel.tsx` | Home page "What We Do" carousel — client component |
| `components/ServicesAccordion.tsx` | Services page accordion — client component |
| `components/Navbar.tsx` | Sticky nav with brand dots — client component |
| `components/Footer.tsx` | Dark footer with tagline |
| `app/globals.css` | Tailwind v4 @theme, fadeInUp, badgePop, bounceIn animations |
| `app/layout.tsx` | Root layout, DM Serif Display + Inter fonts, OG metadata |
| `app/sitemap.ts` | Sitemap — update baseUrl before deploy |
| `app/robots.ts` | Robots — update baseUrl before deploy |
| `tsconfig.json` | FigmaSiteDesignV1 excluded from TS compilation |
| `FigmaSiteDesignV1/` | Figma reference export — do not modify |
