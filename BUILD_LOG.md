# WGI Marketing — Build Log
# Tracks all changes made during the BRIEF.md rebuild

---

## Phase 1 — Design System
**Date:** 2026-05-08
**Status:** Complete ✅

### Files Changed
- `app/globals.css` — Full rewrite
  - Replaced blue brand tokens (`brand-deep`, `brand-mid`, `brand-light`) with new design system tokens in `@theme`
  - Added: `--color-charcoal: #2B2B2B`, `--color-amber: #F5C842`, `--color-warm-white: #FAFAF5`, `--color-cream: #F0EDE4`, `--color-coral: #E8573A`
  - Added: `--font-sans: var(--font-inter)`, `--font-serif: var(--font-playfair)`
  - Updated body default: `background: #FAFAF5`, `color: #2B2B2B`
  - Enabled `scroll-behavior: smooth` on `html`
  - Removed all old animation keyframes (fade-in-up, badge-pop, bounce-in) — belonged to old blue build

- `app/layout.tsx` — Font update only
  - Replaced `DM_Serif_Display` import with `Playfair_Display`
  - Updated variable name from `--font-dancing` to `--font-playfair`
  - Added weights `["400", "700"]` and styles `["normal", "italic"]` to Playfair config
  - Updated `html` className to reference `playfairDisplay.variable`

### Notes
- Tailwind v4 uses `@theme` CSS syntax — no `tailwind.config.js`. BRIEF instruction to use `tailwind.config.js` adapted accordingly.
- Utility classes: `bg-charcoal`, `text-amber`, `bg-warm-white`, `bg-cream`, `text-coral`, `font-sans`, `font-serif`

---

## Phase 2 — Global Layout, Header & Footer
**Date:** 2026-05-08
**Status:** Complete ✅

### Files Changed
- `components/Navbar.tsx` — Full rewrite
  - Background: `bg-charcoal`
  - Left: amber rounded-lg logo placeholder ("LOGO") + "WGI Marketing" in `font-serif` (Playfair Display)
  - Right: nav links — Home | Services | About | Contact Us (added About page)
  - Hover: amber underline slides in from left using `<span>` + `scale-x` + `group-hover`
  - Active state: amber underline always visible on current page
  - Sticky with `shadow-lg` on scroll (scroll listener via `useEffect`)
  - Mobile: animated hamburger → `X` on open; full-width charcoal dropdown with stacked links

- `components/Footer.tsx` — Full rewrite
  - Background: `bg-charcoal`
  - Left: © 2026 copyright in white text-sm
  - Right: Terms of Service | Privacy Policy links
  - Center below: "Ottawa, Ontario" in muted white

- `app/layout.tsx` — Cleanup
  - Removed `import Script from "next/script"` (reCAPTCHA not in BRIEF scope)
  - Removed `<Script src="https://www.google.com/recaptcha/api.js" .../>` element
  - Removed `founder` field from `localBusinessSchema` (Phase 7 rule: no personal info in codebase)

---

## Phase 3 — Hero Section (Homepage)
**Date:** 2026-05-08
**Status:** Complete ✅

### Files Changed
- `app/globals.css` — Added `--animate-blink` token and `@keyframes blink` for the cursor

- `hooks/useTypewriter.ts` — New file; custom React hook
  - Cycles through 3 phrases: "turn ad spend into real results", "scale with data-driven ad campaigns", "stop guessing and start converting"
  - Typing speed: 80ms/char | Deleting speed: 40ms/char | Pause after full phrase: 2s
  - Sets `cycleComplete = true` after the third phrase is fully typed for the first time

- `hooks/useRotatingText.ts` — New file; replaced typewriter with rotating text hook
  - Phrases rotate every 3s via `setInterval`
  - `phraseIndex` used as React `key` to trigger re-animation on each swap
  - `cycleComplete` set to `true` when last phrase (index 2) is shown for the first time

- `hooks/useTypewriter.ts` — Deleted (replaced by useRotatingText)

- `app/globals.css` — Removed `--animate-blink` / `@keyframes blink`; added `--animate-phrase-in` / `@keyframes phraseIn` (slides in from top: translateY(-100%) → translateY(0), opacity 0 → 1, 0.5s ease-out)

- `components/HeroSection.tsx` — New client component
  - `min-h-screen bg-warm-white`, centered vertically and horizontally
  - Heading: "We help businesses" (static, block) + rotating phrase in `overflow-hidden` container clipping the entry animation
  - Phrase uses `key={phraseIndex}` to re-trigger `animate-phrase-in` on each swap
  - Removed typewriter cursor — no longer needed
  - Motto: "...Because we Get It" in `font-serif italic text-xl text-coral`, fades in once last phrase first appears
  - CTA: "Let's Get Started" → `/contact`, primary amber button style
  - Video placeholder: `aspect-video bg-cream rounded-xl border-2 border-dashed border-amber/30`

- `app/page.tsx` — Full rewrite; old blue content removed; imports HeroSection

### User Feedback Applied
- Replaced typewriter with rotating text (slide in from top) — typewriter felt "janky"
- Reverted back to typewriter after further feedback — rotating text preferred less
- Fixed layout stability: split heading into two block lines so "We help businesses" never moves; typewriter text starts from the same fixed left edge on line 2 and grows right. Removed text-center from heading container to prevent the centering algorithm from shifting line 1 as line 2 changes length.

---

## Phase 4 — Homepage Sections
**Date:** 2026-05-08
**Status:** Complete ✅

### Files Changed
- `components/WhatWeDo.tsx` — New; bg-cream; 3-column card grid (stacks on mobile); amber SVG icon, Playfair heading, description per card; hover lift
- `components/FreeOffers.tsx` — New; bg-charcoal; amber title; 2-column card grid; amber/30 border cards with bg-white/5; amber CTA buttons linking to /contact
- `components/WhyWGI.tsx` — New; bg-warm-white; 2-column layout (lg); left: 3 amber-dash statements + bordered paragraph; right: cream stat block (3+, 100+, Ottawa) with amber values
- `components/AboutSnippet.tsx` — New; bg-cream; 2-column layout; photo placeholder left (md:order-1), text right (md:order-2) so text is first in DOM for mobile; aspect-square placeholder with person icon
- `components/CTABanner.tsx` — New reusable component; bg-charcoal; amber Playfair headline; white subtext; amber CTA → /contact. Used on homepage, services, and about pages.
- `app/page.tsx` — Updated; imports and renders all 6 sections in order: HeroSection → WhatWeDo → FreeOffers → WhyWGI → AboutSnippet → CTABanner

### User Feedback Applied (Post-Phase 4 Review)
- `FreeOffers.tsx` — Added "one per business" disclaimer note below the two cards
- `WhyWGI.tsx` — Full redesign: removed "No automation" framing; new statements emphasize human judgment without dismissing AI; AI explicitly acknowledged in paragraph as a tool that enhances, not replaces; "Ottawa-based" moved out of stat block into its own amber/5 callout card with pin icon so it reads as a bonus extra; number stats (3+, 100+) kept clean in their own cream block; text contrast raised to charcoal/80+
- `AboutSnippet.tsx` — Full redesign: replaced large aspect-square photo placeholder with compact two-card row; Dean (Chief Morale Officer) restored with /Dean4.jpg photo; section renamed "The Team"
- `Footer.tsx` — Reduced from py-8 to py-5; copyright, location, and legal links on one compact row; added border-t-2 border-amber/20 to visually separate from CTABanner (both were bg-charcoal and blended)
- `WhatWeDo.tsx` — Text contrast raised: charcoal/60 → charcoal/75, charcoal/70 → charcoal/80

### Section Background Alternation
Hero: warm-white → What We Do: cream → Free Offers: charcoal → Why WGI: warm-white → About Snippet: cream → CTA Banner: charcoal

---

## Phase 5 — Inner Pages
**Date:** 2026-05-08
**Status:** Partial — awaiting Formspree endpoint before Contact page form ⏸

### Files Changed
- `app/services/page.tsx` — Full rewrite; warm-white page header; 5 stacked alternating service blocks (cream/warm-white); amber bullet markers; outcome line with amber left border; "No pressure. No obligation." in amber for Free Audit; CTABanner at bottom
- `app/about/page.tsx` — New file; BRIEF copy used with one adjustment: "not automation" → "not templated" per user feedback on AI framing; clean long-form layout max-w-2xl; section headings in Playfair; "Simple. Transparent. Human." in serif italic; CTABanner at bottom
- `app/terms/page.tsx` — Restyled to new design system; legal content preserved; personal email replaced with @wgimarketing social handles + /contact link
- `app/privacy/page.tsx` — Restyled to new design system; legal content preserved; personal email replaced with @wgimarketing social handles + /contact link; bullet list updated to amber dot style
- `app/contact/page.tsx` — PENDING: awaiting Formspree endpoint answer

### Notes
- About page "not automation" phrase updated to "not templated" to align with user feedback on AI framing (user wants to acknowledge AI as a helpful tool, not dismiss it)
- Terms/Privacy: kept existing detailed legal content rather than replacing with BRIEF placeholder text — more valuable to the user

---

## Phase 6 — Animations
**Date:** 2026-05-08
**Status:** Complete ✅

### Files Changed
- `components/AOSInit.tsx` — New client component; loads AOS 2.3.1 JS from unpkg CDN via next/script (strategy: afterInteractive); onLoad calls AOS.init({ duration: 500, once: true, offset: 80 })
- `app/layout.tsx` — Added AOS 2.3.1 CSS CDN link in `<head>`; imported and rendered `<AOSInit />` in `<body>`
- `components/HeroSection.tsx` — CTA and video placeholder: `data-aos="fade-up"` with delays 200/300ms
- `components/WhatWeDo.tsx` — Section heading: `data-aos="fade-up"`; each card: `data-aos="fade-up"` with staggered delays (0, 100, 200ms)
- `components/FreeOffers.tsx` — Heading and intro: `data-aos="fade-up"`; Audit card: `data-aos="fade-up"`; Call card: `data-aos="fade-up" delay 100ms`
- `components/WhyWGI.tsx` — Heading: `data-aos="fade-up"`; statements: `data-aos="fade-left"` staggered (0, 100, 200ms); paragraph: `data-aos="fade-up"`; stats block: `data-aos="fade-up"`; Ottawa callout: `data-aos="fade-up" delay 100ms`
- `components/AboutSnippet.tsx` — Heading: `data-aos="fade-up"`; founder card: `data-aos="fade-right"`; Dean card: `data-aos="fade-left"`
- `components/CTABanner.tsx` — Inner content div: `data-aos="fade-up"`

---

## Phase 5 — Inner Pages (Contact page update)
**Date:** 2026-05-08
**Status:** Complete ✅

### Files Changed (Contact page)
- `app/contact/page.tsx` — Added proper page layout: warm-white header with "Get In Touch" h1 + subtext; form section below; ContactForm rendered inside section
- `app/contact/ContactForm.tsx` — Full multi-type Formspree form (already logged at end of Phase 5 above)

---

## Phase 7 — Polish & Responsive Review
**Date:** 2026-05-08
**Status:** Pending
