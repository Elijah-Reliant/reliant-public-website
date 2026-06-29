# Hero image drop-in

The hero currently uses a built-in, license-free **photo-style SVG** of a
daytime commercial office building (no external assets, nothing to license).

To use a **real photo** instead:

1. Add a license-safe daytime commercial-property photo to this `public/`
   folder named **`hero-building.jpg`** (or `.png`/`.webp`).
   - Target look: daytime commercial office building / office park, glass
     facade, clean parking lot, professional business-hours feel.
   - NOT nighttime, NOT residential, NOT a construction site, NOT a cheesy
     handshake stock photo.
   - Safe sources: your own photography, or a permitted stock license
     (e.g. Unsplash/Pexels license, or a paid stock license you hold).

2. In `src/App.jsx`, set the constant near the top:

   ```js
   const HERO_PHOTO_SRC = '/hero-building.jpg'
   ```

   (It ships as `''`, which renders the built-in SVG.)

The dark premium overlay and gold accents are applied automatically on top of
whatever you use, so a real photo will blend into the hero immediately.
