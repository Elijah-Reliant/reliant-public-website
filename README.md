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

- **Daytime premium feel, not a blackout look.** The header, hero, partner-network
  banner, and footer stay dark navy (`#070A0F`) with matte gold accents (`#C9A24D`).
  The working sections (trust cards, property showcase, services, how-it-works,
  why, contact) use a bright daylight theme (light gray/white backgrounds, dark
  navy text) so the site reads as active during business hours.
- **Daytime commercial-property imagery** is rendered as inline SVG scenes
  (`src/PropertyScene.jsx`): an office park behind the hero card, plus office /
  retail / industrial scenes in the showcase band — blue sky, sunlight, glass
  facades, landscaping, and parking lots. Vector and license-free, so they scale
  crisply and bundle with no external dependencies.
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

No external image files are bundled. All visuals are built in-code — CSS
gradients/brand colors plus the inline SVG daytime property scenes in
`src/PropertyScene.jsx`. The site is fully self-contained with no image
licensing concerns.

## Still needs polish (future work)

- Swap the SVG property scenes for real daytime photography of commercial
  properties / completed work when assets are available (drop-in: replace the
  `<PropertyScene />` usages with `<img>`).
- Wire the contact form to a backend or form service.
- Real Privacy Policy and Terms of Service pages (currently `#` placeholders).
- Final logo/wordmark asset (currently a CSS monogram).
