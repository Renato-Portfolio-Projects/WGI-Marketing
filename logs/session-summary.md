# Session Summary
Last updated: 2026-05-10

## Current Project State
Full site rebuild complete (Phases 1–7 of BRIEF.md). New design system (charcoal/amber/warm-white/cream/coral), Playfair Display + Inter, all 5 pages built, multi-type Formspree contact form wired, AOS scroll animations, Phase 7 polish done. Site is code-complete but intentionally NOT deployed yet.

**Deployment is deferred ("Phase 2").** Before going live the site needs to reflect the actual business:
1. Hero video (placeholder currently in HeroSection)
2. Copy rewrites — make the voice more personally "Renato"
3. Pricing model developed → drives Services page restructure
4. Pricing + stronger documentation = stronger client leads

**Next session focus: Pricing model.** Once the pricing structure is decided (retainer vs. project, tiers, what's included), the Services page restructure and any new sections follow naturally.

---

## Tech Stack
- Next.js (App Router) · React 19 · Tailwind CSS v4
- Fonts: Playfair Display (headings/serif), Inter (body) via next/font/google
- Hosting: Vercel (not yet deployed)
- Forms: Formspree — single endpoint `xnjwggny`, multi-type with hidden `form_type` field
- Animations: AOS 2.3.1 via CDN (AOSInit.tsx — refreshHard on route change)
- No reCAPTCHA (removed in rebuild — not in BRIEF scope)

---

## Pages
| Page | Route | Status |
|------|-------|--------|
| Home | `/` | Complete |
| Services | `/services` | Complete — will be restructured once pricing model is ready |
| About | `/about` | Complete |
| Contact | `/contact` | Complete — multi-type form (Onboarding / Ad Dev / Support) |
| Privacy Policy | `/privacy` | Complete |
| Terms of Service | `/terms` | Complete |

---

## Components
| File | Purpose |
|------|---------|
| `components/Navbar.tsx` | Sticky charcoal nav, amber underline hover, mobile hamburger |
| `components/Footer.tsx` | Compact charcoal footer, amber/20 top border |
| `components/HeroSection.tsx` | Typewriter hero — video placeholder, ...Because We Get It motto |
| `components/WhatWeDo.tsx` | 3-card service overview, bg-cream |
| `components/FreeOffers.tsx` | Free audit + strategy call cards, bg-charcoal |
| `components/WhyWGI.tsx` | Statements + stats block, bg-warm-white |
| `components/AboutSnippet.tsx` | Founder placeholder + Dean card |
| `components/CTABanner.tsx` | Reusable CTA section, bg-charcoal, py-10 |
| `components/AOSInit.tsx` | AOS CDN loader + refreshHard on route change |
| `app/contact/ContactForm.tsx` | Multi-type Formspree form with dynamic fields + success modal |
| `hooks/useTypewriter.ts` | Typewriter hook with module-level cycleComplete persistence |

---

## Design System (globals.css + Tailwind v4 @theme)
| Token | Value | Usage |
|-------|-------|-------|
| `charcoal` | #2B2B2B | Header, footer, CTA sections, body text |
| `amber` | #F5C842 | Primary CTA, accents, bullet dots |
| `warm-white` | #FAFAF5 | Page background, alternating sections |
| `cream` | #F0EDE4 | Alternating sections, card backgrounds |
| `coral` | #E8573A | Motto only ("...Because We Get It") |

---

## Dean Photos (/public)
| File | Status |
|------|--------|
| Dean1.jpg | Available |
| Dean2.jpg | Available |
| Dean3.jpg | Not used (contains a person) |
| Dean4.jpg | **Active** — AboutSnippet profile photo |
| Dean5.jpg | Available |

---

## Before Going Live (Hard Requirements)
1. **Hero video** — record and drop into HeroSection video placeholder
2. **Pricing model** → Services page restructure
3. **Copy rewrites** — make voice more personal throughout
4. **Favicon** — swap `app/favicon.ico` once logo is designed
5. **og:image** — 1200×630 branded image in `/public/`
6. **Domain** — confirm `wgimarketing.ca`, update `siteUrl` in `app/layout.tsx`
7. **Formspree** — confirm `xnjwggny` endpoint is receiving correctly
8. **Deploy to Vercel**

---

## Key Files
| File | Purpose |
|------|---------|
| `BRIEF.md` | Original build blueprint (Phases 1–7) — executed, use for reference |
| `BUILD_LOG.md` | Change log for every phase of the rebuild |
| `SERVICES_COPY.md` | Full services copy used in the current services page |
| `logs/session-summary.md` | This file — update at end of each session |
| `app/layout.tsx` | Root layout — fonts, OG metadata, JSON-LD schema, AOS CSS link |
| `app/globals.css` | Tailwind v4 @theme tokens + blink animation |
