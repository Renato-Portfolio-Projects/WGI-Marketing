# WGI Marketing — Master Site Build Brief
# Version 2.0 | MVP Build

---

## HOW TO USE THIS FILE

You are Claude Code. Your job is to build the WGI Marketing website by working through
this brief in order, one phase at a time. Follow these rules throughout the entire build:

1. Read ALL existing project files before writing a single line of code
2. Complete each phase fully before moving to the next
3. At every PAUSE point, stop and ask the user the listed questions before continuing
4. Never skip a phase — each one depends on the last
5. When in doubt about a design decision not covered here, ask the user
6. Keep all code clean, commented, and organized in logical files
7. After every phase, confirm completion and summarize what was built before moving on
8. This brief overrides anything in the existing project files where there is a conflict
   EXCEPT for PROJECT_RULES.md hard constraints, which are always respected

---

## EXISTING PROJECT FILES — READ FIRST

Before starting Phase 1, read and internalize these files in order:

1. AGENTS.md — critical Next.js rules, read before writing any Next.js code
2. PROJECT_RULES.md — hard constraints that cannot be violated
3. README.md — tech stack and project overview
4. CONTENT_GUIDE.md — tone of voice and messaging rules
5. COMPONENT_SPEC.md — existing component specifications (services section structure
   from this file takes priority over any conflicting structure in this brief)
6. WGI_WebsiteDesign.md — original design plan, use the services detail from section 6

> IMPORTANT: Do NOT use RenatoProfile.md — it contains personal information that
> should not be referenced in code or content.

After reading all files, confirm to the user:
"I've read all existing project files. Here's what I found: [summarize stack, existing
pages, and any components already built]. I'll now begin Phase 1."

---

## BUSINESS CONTEXT

- **Business Name:** WGI Marketing
- **WGI stands for:** "We Get It"
- **Business Motto:** ...Because we Get It
- **Location:** Ottawa, Ontario, Canada
- **Service:** Meta advertising consultancy — onboarding, ad development,
  optimization, and support
- **Target Audience:** Small and medium Ottawa-based businesses
- **Brand Tone:** Warm, professional, familial, approachable. Think "local expert
  who genuinely cares" not "corporate agency." Every design and copy decision
  should reflect this.
- **Social Handles (placeholder):** @wgimarketing (Facebook, Instagram — not yet live)

---

## TECH STACK (LOCKED)

- **Framework:** Next.js (App Router) — read AGENTS.md before writing any Next.js code
- **Styling:** Tailwind CSS — use Tailwind utility classes as the primary styling method.
  Custom CSS only when Tailwind cannot achieve the result.
- **Hosting:** Vercel
- **Forms:** Formspree — see Phase 5 for multi-type form implementation details
- **Fonts:** Google Fonts (Playfair Display + Inter) via next/font/google
- **Animations:** AOS (Animate On Scroll) library via CDN

---

## NAVIGATION STRUCTURE

### Main Navigation (Header — every page)
Home | Services | About | Contact Us

### Footer Navigation (Footer — every page)
Terms of Service | Privacy Policy

---

## PHASE 1 — Design System

**Objective:** Replace the existing blue color scheme entirely. Establish the new
global design system as Tailwind config tokens before touching any layout or content.

### Colors

| Role                  | Name          | Hex       | Tailwind Token     |
|-----------------------|---------------|-----------|--------------------|
| Header / Footer       | Charcoal      | #2B2B2B   | color-charcoal     |
| Primary CTA           | Amber Yellow  | #F5C842   | color-amber        |
| Page Background       | Warm White    | #FAFAF5   | color-warm-white   |
| Alternating Sections  | Cream         | #F0EDE4   | color-cream        |
| Body Text             | Charcoal      | #2B2B2B   | color-charcoal     |
| Motto Accent          | Deep Coral    | #E8573A   | color-coral        |

Add all tokens to tailwind.config.js under theme.extend.colors.

> IMPORTANT: Deep Coral (#E8573A) is used ONLY for the motto text
> ("...Because we Get It") in Version 1. Do not use it anywhere else
> without explicit instruction.

### Typography

| Role      | Font             | Weight       |
|-----------|------------------|--------------|
| Headings  | Playfair Display | 700          |
| Body      | Inter            | 400 / 500    |
| Motto     | Playfair Display | 400 Italic   |

Load both from Google Fonts via next/font/google.

### Spacing

Use Tailwind's default spacing scale. Minimum section padding: py-16 (64px).
Generous whitespace throughout — when in doubt, add more space not less.

### Global Component Rules

**Buttons — Primary**
- Background: Amber Yellow (#F5C842)
- Text: Charcoal (#2B2B2B), font-semibold
- Rounded: rounded-lg
- Padding: px-6 py-3
- Hover: hover:-translate-y-0.5 + subtle amber shadow
- Transition: transition-all duration-200

**Buttons — Secondary (outlined)**
- Background: transparent
- Border: border-2 border-charcoal
- Text: Charcoal
- Same hover lift as primary

**Section Titles**
- Font: Playfair Display 700
- Title case: capitalize every word except connecting words
  (a, an, the, of, in, to, and, but, for, etc.)

**Cards**
- Background: white
- Border: border border-gray-100
- Rounded: rounded-xl
- Hover: hover:-translate-y-1 hover:shadow-md transition-all duration-200

**Layout**
- Sections alternate between Warm White and Cream backgrounds
- Minimum section padding: py-16, prefer py-20 or py-24
- Layouts vary per section — avoid stacking everything in a centered column
- Mobile first — every section must be fully responsive

### ⏸ PAUSE — Phase 1 Complete

Ask the user:
"The design system and Tailwind config are set up. The old blue color scheme has
been replaced. Are you happy with these foundations before I start building structure?"
Wait for approval before moving to Phase 2.

---

## PHASE 2 — Global Layout, Header & Footer

**Objective:** Build the persistent header and footer as reusable Next.js components.

### Header Component

- Background: Charcoal (#2B2B2B)
- Left: Logo placeholder (rounded square labeled "LOGO" in amber) + "WGI Marketing"
  in Playfair Display, white, text-xl, beside the logo
- Right: Nav links — Home | Services | About | Contact Us
- Nav links: white, Inter, smooth underline slides in from left on hover
- Header is sticky with a subtle shadow on scroll
- Mobile: hamburger icon (white) toggles a full-width Charcoal dropdown
  with nav links stacked vertically

### Footer Component

- Background: Charcoal (#2B2B2B)
- Left: "© 2026 WGI Marketing. All rights reserved." — white, text-sm
- Right: Terms of Service | Privacy Policy — white, text-sm
- Optional center or below: "Ottawa, Ontario" in muted white
- Clean and minimal

### Page Layout Wrapper

- Header at top, Footer at bottom, content in between on every page
- Smooth scroll behavior enabled globally

### ⏸ PAUSE — Phase 2 Complete

Ask the user:
"Header and footer are built. Does the navigation feel right? Any changes to
styling or spacing before I build the hero section?"
Wait for approval before moving to Phase 3.

---

## PHASE 3 — Hero Section (Homepage)

**Objective:** Build the homepage hero. Warm, bold, immediately clear.

### Layout

- min-h-screen, Warm White background
- Content centered vertically and horizontally
- Generous padding all sides

### Typewriter Statement

- Static text (renders immediately): "We help businesses"
- Font: Playfair Display 700, text-4xl md:text-5xl lg:text-6xl
- Followed immediately by typewriter-animated text cycling through:
  1. turn ad spend into real results
  2. scale with data-driven ad campaigns
  3. stop guessing and start converting
- Typewriter text matches static text in size and weight
- Typing speed: moderate
- Cursor: blinking bar, Amber Yellow (#F5C842)
- After each phrase: pause 2 seconds, erase, type the next
- Implement with a custom React hook — no heavy external libraries

### Motto

- Below the typewriter statement
- Text: "...Because we Get It"
- Font: Playfair Display italic
- Color: Deep Coral (#E8573A)
- Size: text-xl
- Animation: fades in after first full typewriter cycle. Once only.

### CTA Button

- Text: "Let's Get Started"
- Primary button style
- Centered, below motto
- Links to: /contact

### Video Placeholder

- Centered below CTA
- rounded-xl, border-2 border-dashed, amber border at low opacity, cream background
- Inside: camera icon + "Intro Video — Coming Soon"
- max-w-2xl, aspect-video

### ⏸ PAUSE — Phase 3 Complete

Ask the user:
"The hero is built. How does the typewriter pacing feel? Any layout or sizing
changes before I move to the homepage sections?"
Wait for approval before moving to Phase 4.

---

## PHASE 4 — Homepage Sections (Below Hero)

**Objective:** Build trust, explain the offer, surface free value, push to contact.

### Section Order

1. What We Do
2. Free Offers ← HIGH PRIORITY
3. Why WGI
4. About Snippet (placeholder)
5. CTA Banner

---

### Section 1 — What We Do

- Background: Cream (#F0EDE4)
- Title: "What We Do"
- Intro: "Three ways WGI Marketing helps Ottawa businesses grow."
- Layout: 3 cards, grid-cols-3 desktop, stacked mobile
- Each card: icon placeholder, service name, 2–3 sentence description, hover lift

Cards:
1. **Meta Ads Setup & Launch** — Getting your business on Meta the right way.
   From Business Manager to pixel setup, we handle the foundation so your ads
   have the best possible chance of working from day one.

2. **Campaign Creation & Optimization** — We build your campaigns by hand using
   real platform data and Meta best practices. No templates. No guesswork.
   Just ads designed to perform — and ongoing optimization to keep them that way.

3. **Support & Consultation** — Already running ads but not seeing results?
   We offer ongoing support, performance reviews, and strategy sessions to help
   you understand what the data is telling you.

---

### Section 2 — Free Offers

- Background: Charcoal (#2B2B2B) — intentionally stands out
- Title in Amber Yellow: "Try Before You Commit"
- Intro in white: "We believe you should see value before spending a dollar.
  That's why we offer two completely free services — no obligation, no pressure."
- Layout: 2 cards side by side desktop, stacked mobile
- Cards: dark bg, amber border, white text

Card 1 — **Free Meta Business Audit**
We'll review your existing Meta setup — pages, ad accounts, Business Manager,
and configuration — and give you an honest assessment of what's working,
what isn't, and what to fix first.
No cost. No commitment.
Button: "Request a Free Audit" → /contact

Card 2 — **Free Strategy Call**
Up to one hour. We'll talk through your business, your goals, and whether
Meta advertising even makes sense for where you're at right now.
If it doesn't, we'll tell you that too. No hard sell. Ever.
Button: "Book a Free Call" → /contact

---

### Section 3 — Why WGI

- Background: Warm White (#FAFAF5)
- Title: "Why WGI Marketing"
- Layout: statements left, warm visual/stat block right
- 3 statements with small amber accent marker before each:
  — "Every campaign built by hand. No automation. No shortcuts."
  — "Real Meta platform experience — not textbook theory."
  — "Ottawa-based. Available in person. Invested in your success."
- Paragraph below:
  "We started WGI because Ottawa's small businesses deserve access to real
  advertising expertise — without the agency markup or the runaround.
  You built your business with your own hands. Your advertising should be
  built the same way."

---

### Section 4 — About Snippet (Placeholder)

- Background: Cream (#F0EDE4)
- Layout: photo placeholder left, text right (reversed on mobile)
- Photo: rounded-xl placeholder box, "Photo Coming Soon"
- Heading: "The Person Behind WGI"
- Body: "This section will introduce the founder of WGI Marketing — the experience,
  the philosophy, and the reason this business exists. Photo and bio coming soon."
- Style warmly — not obviously incomplete

---

### Section 5 — CTA Banner

- Background: Charcoal (#2B2B2B)
- Headline in Amber Yellow, Playfair Display: "Ready to Stop Guessing?"
- Subtext in white: "Let's talk about what Meta Ads can do for your business.
  First conversation is always free."
- Button: "Let's Get Started" → /contact
- Centered, clean, no clutter

---

### ⏸ PAUSE — Phase 4 Complete

Ask the user:
"Homepage sections are built. Does the flow feel right — hero, services, free offers,
trust, about, CTA? Anything to add, reorder, or change before inner pages?"
Wait for approval before moving to Phase 5.

---

## PHASE 5 — Inner Pages

### Services Page (/services)

Title: "Services We Offer"

Use the detailed service structure from WGI_WebsiteDesign.md section 6.
Structure as full-width stacked blocks per COMPONENT_SPEC.md — not a grid.
Each block: heading, bullet list of what's included, one-line outcome.

Services:

**Meta Ads Setup & Launch**
- Business Manager setup or cleanup
- Ad account configuration
- Pixel installation (when applicable)
- Campaign structure setup
- First campaign launch
Outcome: Get you running ads properly from day one.

**Campaign Creation**
- Audience targeting setup
- Ad copy guidance
- Creative structure planning
- Campaign objective selection
- Launch-ready campaign build

**Campaign Optimization**
- Performance monitoring
- Budget adjustments
- Audience refinement
- Ad iteration and creative testing
- Ongoing performance improvements

**Meta Business Setup & Security**
- Business Manager setup
- Page and ad account linking
- Permissions and admin setup
- Security best practices
- Fixing broken or flagged setups

**Free Meta Audit**
- Full review of current Meta setup
- Issue and gap identification
- Honest improvement suggestions
- Readiness assessment for running ads
No pressure. No obligation.

Include CTA banner at bottom of Services page.

---

### About Page (/about)

Use the following copy exactly. Do not rewrite or restructure it.

---

**About WGI Marketing**

*The name says it all.*

WGI stands for "We Get It" — and that's not a tagline we came up with in a boardroom.
It's a promise built from three years of hands-on experience working directly on Meta's
advertising platform, managing over 100 client accounts monthly and delivering real,
measurable results for businesses across retail, entertainment, healthcare, and beyond.

We've seen what works. We've seen what doesn't. And we've seen what happens when
businesses trust the wrong people with their ad spend.

**Why We Started WGI**

The digital advertising space is crowded with consultants selling confidence they haven't
earned. AI-generated ad copy, templated campaigns, recycled strategies — dressed up and
sold at agency prices to businesses that deserve better.

We started WGI because Ottawa's small and medium businesses deserve access to the same
level of expertise that major brands pay premium agencies for — without the corporate
markup, the revolving door of account managers, or the one-size-fits-all approach.

You built your business with your own hands. Your advertising strategy should be
built the same way.

**What Makes Us Different**

Every campaign we build is built by hand. Every optimization decision is grounded in
real platform data, real Meta best practices, and real experience — not guesswork,
not automation, and not shortcuts.

We love numbers. We love data. And we believe that the best advertising decisions
aren't made on gut feel — they're made by people who know how to read what the
platform is actually telling you and act on it with intention.

That's the difference between spending money on ads and investing in them.

**How We Work**

Simple. Transparent. Human.

You provide the content. We handle the rest — from campaign development and audience
targeting to ongoing optimization and results reviews. We move at your pace, communicate
clearly, and we mean it when we say we're open to meeting you in person.

We're an Ottawa business serving Ottawa businesses. That matters to us.

No long-term commitments before we've proven our value. No jargon. No runaround.

Just results, from people who get it.

---

Include CTA banner at bottom of About page.

---

### Contact Us Page (/contact)

Heading: "Get In Touch"
Subtext: "Whether you're ready to start or just have questions — we'd love to
hear from you. First conversation is always free."

#### Formspree Multi-Type Form

> PAUSE before building the form. Ask the user:
> "For the multi-type form, I'll use a single Formspree endpoint with a hidden
> field that passes the form type with each submission so you can see it in your
> inbox. Do you have a Formspree account and endpoint URL ready, or should I
> build with a placeholder endpoint for now?"
> Wait for their answer before proceeding.

Form structure:

Dropdown at top:
Label: "What can we help you with?"
Options: Select a service type... (default, disabled) | Online Advertising
Onboarding | Ad Development & Optimization | Support Issues

Hidden input named "form_type" — value set dynamically via JavaScript to match
the selected dropdown option. Submitted to Formspree with every submission.

Fields update dynamically based on selection (show/hide, not add/remove from DOM):

**Online Advertising Onboarding:**
- Full Name (required)
- Business Name (required)
- Business Ad Account Name as it appears on Facebook (optional)
- Facebook Page Name as it appears on Facebook (optional)
- Instagram Page Name as it appears on Instagram (optional)
- Email Address (required)
- Phone Number (optional)
- Tell us about your business (textarea, required)

**Ad Development & Optimization:**
- Full Name (required)
- Business Name (required)
- Business Ad Account Name as it appears on Facebook (optional)
- Facebook Page Name as it appears on Facebook (optional)
- Instagram Page Name as it appears on Instagram (optional)
- Email Address (required)
- Phone Number (optional)
- Tell us about your business (textarea, required)
- Monthly Ad Budget (required, dropdown):
  Under $500/month | $500–$1,500/month | $1,500–$5,000/month | $5,000+/month

**Support Issues:**
- Full Name (required)
- Business Name (required)
- Email Address (required)
- Phone Number (optional)
- Support Ticket Title (required)
- Tell us about your issue (textarea, required)

Form styling:
- Card: max-w-2xl, centered, rounded-xl, white bg, soft shadow, generous padding
- Fields: rounded-lg, full width, generous padding
- Focus: ring-2 ring-amber-400 transition
- Optional fields: labeled "(optional)" in placeholder
- Submit button: full width, Amber Yellow, Charcoal text, "Send Message"
- Hover: lift

Post-submit (per PROJECT_RULES.md — no redirect, success on same page):
Modal that fades in:
- "Thank you for reaching out! We'll be in touch with you shortly."
- "In the meantime, feel free to follow us and send a DM:"
  Facebook: @wgimarketing | Instagram: @wgimarketing (placeholder links)
- X button to dismiss
- Semi-transparent Charcoal overlay behind modal

---

### Placeholder Legal Pages

**/terms**
Title: "Terms of Service"
Body: "Our Terms of Service are currently being finalized. Please check back soon,
or reach out to us directly at @wgimarketing on Facebook or Instagram
with any questions."

**/privacy**
Title: "Privacy Policy"
Body: "Our Privacy Policy is currently being finalized. Please check back soon,
or reach out to us directly at @wgimarketing on Facebook or Instagram
with any questions."

---

### ⏸ PAUSE — Phase 5 Complete

Ask the user:
"All pages are built. Does the form work and switch correctly between types?
Does the About page copy read well on screen? Does the Services page structure
feel right? Any changes before animations?"
Wait for approval before moving to Phase 6.

---

## PHASE 6 — Animations

**Objective:** Layer animations onto the finished site last.

Per PROJECT_RULES.md: subtle only — fade-in, soft transitions, light lift.
No gimmicks. All animations respect prefers-reduced-motion via AOS built-in support.

Load AOS via CDN in Next.js layout. Initialize client-side in useEffect:
- duration: 500
- once: true
- offset: 80

### Spec

**Hero**
- Typewriter: as Phase 3
- Motto: fades in after first cycle, once only
- CTA and video placeholder: data-aos="fade-up" with short delay

**Scroll (AOS)**
- Section headings: data-aos="fade-up"
- Service cards: data-aos="fade-up", staggered data-aos-delay (0, 100, 200ms)
- Free offer cards: data-aos="fade-up", staggered
- Why WGI statements: data-aos="fade-left", staggered
- About snippet: photo data-aos="fade-right", text data-aos="fade-left"
- CTA banner: data-aos="fade-up"

**Hover (Tailwind)**
- All cards: hover:-translate-y-1 hover:shadow-md transition-all duration-200
- All primary buttons: hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200
- Nav links: underline slide-in via Tailwind pseudo-element approach

**Form**
- Input focus: ring-2 ring-amber-400 — Tailwind only
- Submit button: same hover as primary buttons
- Modal: opacity-0 to opacity-100, duration-300

### ⏸ PAUSE — Phase 6 Complete

Ask the user:
"Animations are live. How does everything feel in motion? Anything too much,
too subtle, or missing? Any specific element to adjust?"
Wait for approval before moving to Phase 7.

---

## PHASE 7 — Polish & Responsive Review

Final pass for consistency, responsiveness, and functionality.

**Consistency**
- [ ] All section titles use correct title case
- [ ] All colors from Tailwind config — no hardcoded hex outside config
- [ ] Consistent button styles across all pages
- [ ] Generous, consistent spacing throughout
- [ ] Playfair Display on all headings, Inter on all body text
- [ ] Deep Coral only on the motto

**Responsiveness**
- [ ] 375px (mobile), 768px (tablet), 1440px (desktop) — all correct
- [ ] Hamburger nav works on mobile
- [ ] Hero text scales — no overflow
- [ ] Form usable on mobile — full-width fields
- [ ] Cards stack on mobile
- [ ] No horizontal scroll at any breakpoint

**Functionality**
- [ ] All nav links work
- [ ] Mobile menu opens and closes
- [ ] Form type dropdown switches fields correctly
- [ ] Hidden form_type field updates with dropdown
- [ ] Required field validation works
- [ ] Optional fields clearly labeled
- [ ] Formspree connected or placeholder clearly marked
- [ ] Post-submit modal appears and dismisses
- [ ] Footer links go to /terms and /privacy
- [ ] All hover states work
- [ ] AOS animations fire correctly
- [ ] Typewriter cycles through all 3 phrases correctly
- [ ] Motto fade-in fires after first cycle

**Code Quality**
- [ ] No unused Tailwind classes
- [ ] No console errors or warnings
- [ ] Fonts loading via next/font/google
- [ ] AOS initialized client-side only
- [ ] No personal information in codebase

---

### ⏸ FINAL PAUSE — Build Complete

"The WGI Marketing MVP is complete. Here is a full summary:

✅ Design system — Charcoal, Amber Yellow, Warm White, Cream, Deep Coral
✅ Typography — Playfair Display + Inter
✅ Header — sticky, logo placeholder, full nav, mobile hamburger
✅ Footer — copyright, Ottawa, legal links
✅ Hero — typewriter, motto, CTA, video placeholder
✅ Homepage — services, free offers, why WGI, about snippet, CTA banner
✅ Services page — full stacked service blocks
✅ About page — full approved copy
✅ Contact Us page — dynamic multi-type form + post-submit modal
✅ Terms of Service — placeholder
✅ Privacy Policy — placeholder
✅ Animations — scroll fades, hover lifts, typewriter, form interactions

Still to complete after MVP:
⬜ Logo — replace placeholder
⬜ Intro video — replace placeholder
⬜ Founder photo and bio — homepage About snippet
⬜ Social media handles — update @wgimarketing when live
⬜ Formspree endpoint — confirm and test
⬜ Privacy Policy and Terms of Service — full legal content
⬜ Meta Pixel — add when running paid ads (see WGI_WebsiteDesign.md section 16)

Is there anything you'd like to adjust before we call this the MVP?"

---

## STANDING RULES FOR CLAUDE CODE

- Existing blue color scheme is fully replaced in Phase 1
- No lorem ipsum — use real placeholder text as specified
- Do not add pages or features not in this brief without asking
- Do not use RenatoProfile.md anywhere in the build
- Deep Coral only on the motto in Version 1
- No corporate language, no hype — see CONTENT_GUIDE.md
- Tailwind first — custom CSS only when Tailwind cannot achieve the result
- Read AGENTS.md before any Next.js code
- Simpler is better — this is an MVP
- Ask before assuming anything not covered here
