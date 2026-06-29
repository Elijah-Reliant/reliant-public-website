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

Header · Hero · Value bar · Services (five core lanes) · Who We Serve ·
Ideal Client Profile · How It Works · Why Reliant · Service Partner Network CTA ·
Contact form · Footer.

## Brand assets & hero image (drop-in)

Real brand/photo assets go in [`src/assets/`](src/assets/README-ASSETS.md) and
are detected automatically at build time (via `import.meta.glob`); polished
fallbacks render when they are missing. Nothing is imported from the Command
Center — assets must be placed directly in this project.

| File | Used for | Fallback |
| --- | --- | --- |
| `src/assets/reliant-emblem.png` | Header + footer logo mark | CSS gold "R" monogram |
| `src/assets/reliant-wordmark.png` | Footer wordmark | Text wordmark |
| `src/assets/reliant-logo.png` | Optional header logo | Emblem + text |
| `src/assets/hero-commercial-building.jpg` | Hero background image | Built-in photo-style SVG building |

The hero building in the design mockup is AI-generated — not a real building or
current client. Place a license-safe daytime commercial office building photo at
**`src/assets/hero-commercial-building.jpg`** to use a real image.

## Design notes

- **Dark premium, mockup-driven.** The site is dark navy / black (`#070A0F`)
  end-to-end with matte gold accents (`#C9A24D`) — header, hero, value bar,
  services, properties, process line, why, partner CTA, and footer are all dark.
  A single light section (Contact) is used as an intentional contrast break.
- **Gold line-icons** (`src/Icons.jsx`) carry the value bar, service cards,
  and the How It Works process line (circular gold step icons connected by a
  gold line).
- **Property visuals** are elegant dark line-art (`src/PropertyScene.jsx`):
  steel-blue architectural outlines on a dark navy gradient with matte-gold
  accents and a few lit gold windows — office / retail / industrial. Used behind
  the hero coordination card and in the Properties showcase. Vector +
  license-free, no external assets.
- Hero uses a large bold headline with gold emphasis on "Start to Finish", a
  subtle gold radial glow + faint grid, and a right-side operations card.
- Strong `RELIANT` wordmark with `OPERATIONS GROUP` beneath a gold monogram mark.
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
gradients/brand colors, the gold line-icons in `src/Icons.jsx`, and the dark
line-art property scenes in `src/PropertyScene.jsx`. The site is fully
self-contained with no image licensing concerns.

## Still needs polish (future work)

- Optionally swap the line-art property scenes for real (darkened/treated)
  photography of commercial properties / completed work when assets are
  available (drop-in: replace the `<PropertyScene />` usages with `<img>`).
- Wire the contact form to a backend or form service.
- Real Privacy Policy and Terms of Service pages (currently `#` placeholders).
- Final logo/wordmark asset (currently a CSS monogram).
