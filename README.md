# Portfolio — Bilal Delais

Personal portfolio built with **Astro** and deployed on **Vercel**.
AI engineer for critical systems: space, industry, finance.

🔗 **Live site:** [bilaldelais.com](https://bilaldelais.com)

## Features

- Animated hero: an orbit drawn in SVG, with a satellite tracing its path
- Scroll reveals, animated counters and a timeline that fills as you scroll (GSAP + Lenis)
- One case-study page per project (`/projets/<slug>`), with links to the code and the PDF paper
- Content stays visible with reduced motion, or if the scripts fail to load
- Self-hosted fonts (Lora, Geist, Geist Mono), no external dependency at runtime

## Project Structure

```
/
├── astro.config.mjs
├── src/
│   ├── data.ts                 # All content, for the site and both CVs (edit text here)
│   ├── layouts/Base.astro      # <head>, header, footer
│   ├── pages/index.astro       # Home page
│   ├── pages/projets/[slug].astro
│   ├── scripts/motion.ts       # Animations (GSAP, Lenis)
│   └── styles/global.css
├── scripts/cv.mjs              # CV template: builds both PDFs from src/data.ts
└── public/
    ├── media/                  # Fonts, portrait, social image
    └── assets/                 # CVs and PDF reports (URLs kept from the previous site)
```

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
npm run cv       # rebuilds public/assets/CV_Bilal_Delais.pdf and CV_Bilal_Delais_EN.pdf
```

### One source for the site and the CVs

Job titles, dates, places and figures live in `src/data.ts` only. The site and the two CVs (French, English) read the same file.

- After a change in `src/data.ts`, run `npm run cv`. It needs Node 24 and Google Chrome (or `CHROME_PATH=...`).
- Each CV must fit on one A4 page. If it does not, the command fails: shorten the text, do not change the font size or the margins.
- One switch sits at the top of `src/data.ts`: `DEVIS_DIVISE_PAR_DEUX`.

## Deployment

Vercel detects Astro automatically: build command `astro build`, output `dist/`. Production branch: `main`.

## Technologies Used

- Astro, TypeScript
- GSAP, Lenis
- Claude Code
- Vercel

## Contact

- **Email:** delaisbilal@gmail.com
- **LinkedIn:** [bilal-delais](https://www.linkedin.com/in/bilal-delais-8903b518b/)
- **GitHub:** [bilaldls](https://github.com/bilaldls)
