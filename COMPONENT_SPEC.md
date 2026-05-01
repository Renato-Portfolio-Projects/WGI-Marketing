# WGI Marketing Component Specification

## Layout Components

### Navbar
- WGI Marketing logo/name
- Links: Home, Services, Contact
- Page-based navigation (no single-page scroll layout)

---

### Footer
- Business name
- Ottawa, Ontario
- Legal links

---

## Page Components

### Hero Section
- Headline
- Supporting subtext
- CTA button

---

### Services Section (STACKED LAYOUT)
- Full-width service blocks (not grid)
- Each block includes:
  - Title
  - Bullet points
  - Optional outcome line

---

### CTA Section
- Simple message
- Single button
- Low-pressure conversion style

---

### Contact Form
- Name
- Email
- Phone (optional, included)
- Message
- Success message shown on same page (no redirect)

---

## UI Rules

- Tailwind CSS only
- Clean spacing
- Soft blue color palette
- Subtle shadows only
- Rounded corners for cards
- Minimal but smooth animations allowed

---

## Animation Rules

- Allowed: fade-in, subtle slide-up
- Must feel natural and non-intrusive
- No distracting motion or heavy effects

---

## Reusability Rules

- Create reusable components only if used 2+ times
- Avoid unnecessary abstraction