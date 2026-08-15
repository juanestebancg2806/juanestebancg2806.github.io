# Juan Esteban Cardona García — Personal CV

Personal curriculum vitae site for **Juan Esteban Cardona García**, Senior Software Engineer. Built as a static Astro site with a title-block / sheet aesthetic, deployed to GitHub Pages.

## Stack

- [Astro](https://astro.build) 7
- [Tailwind CSS](https://tailwindcss.com) 4
- TypeScript
- GitHub Actions → GitHub Pages

## Project structure

```text
src/
├── content/          # CV copy and structured data
│   ├── site.ts       # Name, role, contacts, meta, site URL
│   ├── profile.ts
│   ├── experience.ts
│   ├── projects.ts
│   ├── projectKind.ts
│   ├── educationAndCerts.ts
│   ├── stack.ts
│   ├── languagesAndContact.ts
│   └── nav.ts        # Sheet index + implemented sheet meta
├── types/            # Shared CV types (cv.ts)
├── components/
│   ├── ui/           # Reusable primitives (Chip, SheetCard, SectionTitle, …)
│   ├── layout/       # Presentation card, navbar, footer
│   └── sheets/       # Profile → Languages sheets + items
├── layouts/          # Document shell (SEO meta, JSON-LD, atmosphere)
├── pages/            # index, 404, robots.txt
└── styles/           # Design tokens + global CSS
public/               # Favicons, llm.txt, static assets
design/               # HTML mockup reference
```

**Content vs UI:** edit words and job history in `src/content/`. Components stay presentational.

## Getting started

Requires **Node.js ≥ 22.12**.

```sh
npm install
npm run dev
```

Dev server: [http://localhost:4321](http://localhost:4321)

| Command           | Action                                      |
| ----------------- | ------------------------------------------- |
| `npm run dev`     | Start local development server              |
| `npm run build`   | Build production site to `./dist/`          |
| `npm run preview` | Preview the production build locally        |
| `npm run astro …` | Run Astro CLI commands                      |

## Deploy

Pushes to `master` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) and publish to GitHub Pages via the official Astro action.

## Design notes

- Visual reference: `design/cv-mockup.html`
- Sheets fade in on scroll (`IntersectionObserver`); respects `prefers-reduced-motion`
- Presentation card border paints clockwise on load
- Path alias: `@/*` → `./src/*` (see `tsconfig.json`)

## License

Private personal portfolio unless otherwise noted.
