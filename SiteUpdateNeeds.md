# Site Update Needs

A running list of improvements, fixes, and ideas. Add to this as things come up.

---

## Before Go-Live (Hard Requirements)

- [ ] **og:image** — Design a 1200×630 branded graphic and reference it in `app/layout.tsx` metadata. Without it, social share previews will be blank. Design this as part of the rebrand, not as an afterthought.
- [ ] **Favicon** — Swap `app/favicon.ico` once the WGI Marketing logo is designed.
- [ ] **Domain** — Confirm `wgimarketing.ca` and update the 3 TODO placeholders in: `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`.
- [ ] **Business emails** — Replace `renatohb40@gmail.com` in `app/contact/page.tsx` (error fallback) and `app/terms/page.tsx` once dedicated addresses are set up.
- [ ] **reCAPTCHA domain** — Add `wgimarketing.ca` to the allowed domains list in the reCAPTCHA admin console. Add `localhost` too for local dev.
- [ ] **Deploy to Vercel**

---

## Accessibility Fixes

- [x] **`prefers-reduced-motion`** — All animation classes wrapped in `@media (prefers-reduced-motion: no-preference)` in `globals.css`.
- [x] **`aria-expanded` on hamburger menu** — Added to hamburger button in `components/Navbar.tsx`.
- [ ] **Footer contrast** — `text-blue-200/60` (tagline and Privacy/Terms links) is likely failing WCAG contrast on dark navy. Check with a contrast tool and increase opacity or lighten the text.
- [ ] **Carousel side cards** — The prev/next cards are `<button>` elements but give screen readers no action context. Consider adding `aria-label` like `"Go to previous service: {title}"`.
- [ ] **Focus rings** — Ensure consistent visible focus styles across all interactive elements: carousel arrows, carousel dots, accordion buttons. Currently only the hamburger and form inputs are covered.

---

## Design & Style (Rebrand / Figma Phase)

- [ ] **Color palette** — Navy blue is too generic. It reads as SaaS/finance/consulting default. The rebrand should pick a color that says something specific about the brand identity.
- [ ] **Break section layout monotony** — Every home page section currently follows the same pattern: heading → subtext → cards. At least one section should break the rhythm with a different visual treatment (full bleed, asymmetric, typographic anchor, etc.).
- [ ] **Visual texture** — The site is text-only aside from Dean's photo. Even simple iconography per service would meaningfully change how pages read. Consider icons, illustrations, or photography as part of the rebrand.
- [ ] **Hero** — Functional but not a destination. Nothing anchors the eye. Revisit after the color/identity work is done.
- [ ] **Services accordion descriptions** — Short descriptions like "The foundation everything else runs on" are functional but don't sell. These are what a potential client reads before deciding to expand — they should be sharper.

---

## Copy Improvements

- [x] **H1 updated** — Changed to "Meta advertising for Ottawa small businesses" — specific, searchable, local.
- [ ] **Verify certification** — "Meta Certified Media Buying Professional" in the Team section should only appear if the certification is current and active. Credentials on a services site get checked.
- [ ] **Services accordion short descriptions** — See Design section above. "Ongoing monitoring and improvement" does not differentiate or sell the service.

---

## SEO & Metadata

- [x] **LocalBusiness JSON-LD schema** — `ProfessionalService` structured data added to root layout; includes name, description, url, areaServed (Ottawa), address, founder, knowsAbout.
- [x] **Twitter card type** — Changed to `"summary_large_image"` in `app/layout.tsx`; ready for when og:image is designed.
- [x] **Contact page metadata** — Dedicated title and description added; page refactored into server component + `ContactForm.tsx` client component.
- [ ] **Canonical URLs** — Low priority for now, worth adding before launch.

---

## Nice to Have

- [ ] **Renato headshot** — Placeholder is in place in the Team section (`app/page.tsx`). Swap with `<Image src="/renato.jpg" ... />` when photo is taken.
- [ ] **Dean mascot / transparent PNG** — A clean transparent-background Dean PNG (via remove.bg on Dean1/2/5) opens up options: faded background accent, hover mascot on cards, marketing materials.
- [ ] **Social media links** — Footer and Contact success message once LinkedIn/Facebook/Instagram are created.
- [ ] **Testimonials** — First client testimonial. The "Why WGI" section is the natural home.
- [ ] **Services accordion outcome lines** — Ad & Campaign Creation and Campaign Optimization currently have `outcome: null`. Add outcome statements when ready.
- [ ] **Intro video** — A 60–90 second "who I am and why I started this" video in the Team section would do more for trust than any copy. Do this after the rebrand is finalized so the site identity matches. Non-autoplaying only — thumbnail with play button embedded above or below the Renato card. Phone + good light is sufficient, no production crew needed.
