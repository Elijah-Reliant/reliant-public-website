# Reliant brand assets (drop-in)

Place the real Reliant brand/photo assets directly in this folder. The site
detects them automatically at build time and uses them when present; otherwise
it falls back to a polished built-in placeholder.

Expected filenames (use these exact names):

| File | Used for | Fallback if missing |
| --- | --- | --- |
| `reliant-emblem.png` | Header + footer logo mark | CSS gold "R" monogram |
| `reliant-wordmark.png` | Footer wordmark (optional) | Text wordmark "RELIANT / Operations Group" |
| `reliant-logo.png` | Optional full logo (header) | Emblem + text wordmark |
| `hero-commercial-building.jpg` | Hero background building image | Built-in photo-style SVG building |

Notes:
- These assets live **only** in this public website project. Nothing is
  imported from the Reliant Command Center repo — the two projects stay separate.
- The hero building shown in the design mockup is AI-generated; it is not a real
  building or a current client. Replace it with a license-safe commercial office
  building photo when you have one.
- Recommended hero image: daytime glass commercial office building / office park
  with a clean parking lot, landscape orientation, at least ~1600px wide.
