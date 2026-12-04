# Portfolio — Bilal Delais

Personal portfolio built with **Astro** and deployed on **Vercel**.
AI engineer for critical systems: space, industry, finance.

🔗 **Live site:** [bilaldelais.com](https://bilaldelais.com)

## Features

- Scroll-driven background video for the whole page: a continuous descent from orbit to a coastline at dawn, split into one chapter per section
- Projects section on a scroll-driven white "cloud" layer, with dark text for readability
- One case-study page per project (`/projets/<slug>`), with links to the code and the PDF paper
- Static fallback on phones and with reduced motion: one still image per chapter, no video download
- Self-hosted fonts (Lora, Geist, Geist Mono), no external dependency at runtime

## Project Structure

```
/
├── astro.config.mjs
├── src/
│   ├── data.ts                 # All site content (edit text here)
│   ├── voyage.json             # Video chapter timings and size
│   ├── layouts/Base.astro      # <head>, header, footer
│   ├── pages/index.astro       # Home page
│   ├── pages/projets/[slug].astro
│   ├── scripts/voyage.js       # Scroll → video scrub, white layer, reveals
│   └── styles/site.css
└── public/
    ├── media/                  # Background video, posters, stills, fonts, portrait
    └── assets/                 # CVs and PDF reports (URLs kept from the previous site)
```

## Development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## Deployment

Vercel detects Astro automatically: build command `astro build`, output `dist/`. Production branch: `main`.

## Technologies Used

- Astro, vanilla JavaScript
- Background video generated with AI (Higgsfield: Hailuo 2.3 and MiniMax H3)
- Claude Code
- Vercel

## Contact

- **Email:** bilal.delais@mines-ales.org
- **LinkedIn:** [bilal-delais](https://www.linkedin.com/in/bilal-delais-8903b518b/)
- **GitHub:** [bilaldls](https://github.com/bilaldls)
