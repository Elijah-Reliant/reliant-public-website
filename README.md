# Reliant Operations Group — Public Website

Premium one-page marketing site for **Reliant Operations Group**, a commercial
property service coordination company serving West Michigan.

This is a **standalone public website**. It is completely separate from the
private **Reliant Command Center** app and does not touch its code, Supabase,
auth, or business logic.

- Public site (this project): `reliantoperationsgroup.com` / `www.reliantoperationsgroup.com`
- Private Command Center (separate project): `command.reliantoperationsgroup.com`

## Tech stack

- [Vite](https://vitejs.dev/) + [React 18](https://react.dev/)
- Plain CSS (CSS variables for theming) — no UI framework, no backend

## Getting started

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# create a production build in ./dist
npm run build

# preview the production build locally
npm run preview
```

## Project structure

```
reliant-public-website/
├── index.html          # HTML shell + meta tags
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx        # React entry point
    ├── App.jsx         # All homepage sections (single page)
    ├── App.css         # Component / layout styles
    └── index.css       # Brand tokens, resets, base typography
```

## Homepage sections

Header · Hero · Trust cards · Services · How It Works · Why Reliant ·
Service Partner Network CTA · Contact form · Footer.

## Design notes

- Dark navy/black background (`#070A0F`) with matte gold accents (`#C9A24D`).
- Accessible contrast, responsive desktop + mobile layouts, sticky header.
- The hero "Coordination Overview" panel uses **realistic status labels**, not
  fabricated metrics.

## Content / claims policy

Copy intentionally avoids fabricated claims (no "300+ partners", "98%
compliance", "24/7 support", "nationwide network", fake logos, or fake
testimonials). Credible positioning is used instead: West Michigan focused,
vetted service partner network, centralized coordination, proof-of-work
documentation, and service partners reviewed for insurance documentation,
commercial capability, and operational fit.

## Contact form

The contact form is a **static placeholder** — there is no backend yet. On
submit it shows a "form submission coming soon" message and points to
`info@reliantoperationsgroup.com`. A `mailto:` link is also provided.

## Placeholder assets

No external image assets are bundled. Visuals (hero background, panel, accents)
are built with CSS gradients and brand colors, so the site is fully
self-contained and has no image licensing concerns.

## Still needs polish (future work)

- Real photography of commercial properties / completed work.
- Wire the contact form to a backend or form service.
- Real Privacy Policy and Terms of Service pages (currently `#` placeholders).
- Final logo/wordmark asset (currently a CSS monogram).
