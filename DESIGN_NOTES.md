# Portfolio redesign — notes

## Design direction
A research-notebook look: warm near-black ink, bone text, **one** vermilion accent (no purple/blue gradients).
Instrument Serif for display, Inter for body, JetBrains Mono for labels. Hairline rules instead of card grids.

- **Hero:** a loss-surface drawn as contour lines (marching squares) with particles running gradient descent into
  its minima. Canvas, no libraries. Pauses off-screen and on hidden tabs; static frame under `prefers-reduced-motion`.
- **Projects:** alternating editorial rows with a hand-built SVG "plate" per project (concept illustrations, not
  fake UI), plus an expandable case study (problem, approach, features, highlights, simplified pipeline).
- **Capabilities vs. Currently exploring** are separate sections, so learning-in-progress is never shown as expertise.

## Structure
```
app/            layout (metadata, OG, JSON-LD), page, globals.css, robots, sitemap, icon, opengraph-image
components/     Nav, Hero, LossSurface, Projects, ProjectPlates, About, Capabilities, Experience, Contact, Footer, Reveal, Magnetic
lib/data.ts     ALL content lives here — edit this file to change copy, add repo/demo links, add a resume
```

## Dependencies
Only fonts were added to Next/React: `@fontsource/instrument-serif`, `@fontsource-variable/inter`,
`@fontsource-variable/jetbrains-mono` (self-hosted, no Google Fonts request). No animation library.
Removed from the old page: loading screen, custom cursor, floating particles.

## Needs your verification (not verifiable from what I could access)
- **Hybrid NLP "15% higher accuracy"**: kept from your old site, marked "author-reported".
- **Hackathon wording** (AMD Slingshot "Central India runner-up", India–Israel "represent India in Tel Aviv"): kept from
  your old site. I dropped "hundreds of teams" and "10+ hackathon recognitions" / "6+ projects" because they couldn't be
  checked and didn't match the four items listed.
- **Pipeline diagrams / "engineering highlights"** are simplified from your project descriptions. Check that each
  stage matches what you actually built.
- **Not done:** GitHub repo analysis and LinkedIn import (neither was reachable). No repo/demo links are shown yet:
  set `repo` / `demo` per project in `lib/data.ts` and the buttons appear. Resume: put a PDF in `public/` and set
  `SITE.resume`.
- **Higgsfield:** the installed connector is read-only (and the workspace had 0 credits), so nothing was generated.
  To use generated art, add the full connector, export an image to `public/`, and set `image: '/your-file.webp'` on
  a project; it replaces that project's SVG plate automatically.
- Dropped the school entry from the timeline (low recruiter value); easy to restore in `TIMELINE`.

## Integrating into your existing repo
Copy `app/`, `components/`, `lib/` into your project, add the three fontsource packages, and keep your existing
Netlify settings. Notes: the old file used `next/head` inside the App Router (it has no effect there); metadata now
lives in `app/layout.tsx`. Next 16 needs Node ≥ 20.9; set `NODE_VERSION` on Netlify if your site pins an older one.

## Tested
`tsc --noEmit` and `next build` pass (all routes static). Headless Chrome at 1440, 820 and 390 px: no console errors,
no horizontal overflow, all reveals fire, skip link first in tab order, case studies toggle with correct
`aria-expanded`/`inert`, no broken anchors, reduced-motion renders. Not run: Lighthouse, Safari/Firefox, a real Netlify deploy.
