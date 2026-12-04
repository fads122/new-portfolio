# Digital Museum — Developer Portfolio

A museum-style portfolio built with Next.js (App Router), TypeScript, Tailwind CSS 4,
GSAP + ScrollTrigger and Lenis. The Selected Works room is a walkable **CSS 3D museum**
(no WebGL): scrolling moves a virtual camera down a corridor of exhibition rooms.

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Edit your content

| What | Where |
| --- | --- |
| Name, title, intro, about text, principles, contact, availability | `src/data/portfolio.ts` → `profile` |
| Nav items, social links, skills, process stages, career timeline | `src/data/portfolio.ts` |
| Projects (one exhibition room each) | `src/data/projects.ts` |
| Portrait | put a file in `public/` and set `profile.portrait` (e.g. `"/portrait.jpg"`) |
| Project screenshots | put files in `public/projects/` and set `image` on a project |

Anything in `[square brackets]` is a placeholder. Projects marked `placeholder: true`
show a "Placeholder" tag until you replace them.

Each project's `exhibit` picks how its room is staged: `floating`, `framed`, `layered`
or `cinematic` (a dark room — best for your featured piece). Without an `image`,
a generated artwork is drawn from `artwork.motif` and `artwork.palette`.

## How it is built

```
src/
  app/                 layout (fonts, smooth scroll, cursor, grain) and page
  components/
    layout/            Navbar, Footer, CustomCursor, SmoothScroll
    sections/          Preloader, Entrance (hero), About, Expertise, Process, Experience, Contact
    museum/            MuseumScene (3D camera timeline), MuseumCamera, MuseumCorridor,
                       ExhibitionRoom, ExhibitionArtwork, ExhibitPlacard, MuseumNavigation,
                       MuseumGallery (tablet/mobile/reduced-motion fallback), geometry
    ui/                RevealText, Reveal, Parallax, ExhibitionLabel, ProgressIndicator
  data/                portfolio.ts, projects.ts
  lib/                 animations, scroll (Lenis bridge), intro signal, utils
```

- The 3D museum runs on desktop (≥1024px) with motion allowed. Tablet, mobile and
  `prefers-reduced-motion` get a vertical gallery instead.
- Geometry lives in `src/components/museum/geometry.ts`. `roomSpacing` must stay larger
  than the camera distance + `eye` + the deepest exhibit, or the previous room will be
  drawn over the view.
- Elements the camera has passed (or that are far ahead) are hidden each frame
  (`data-cull` attributes), which keeps the scene correct and GPU memory low.
