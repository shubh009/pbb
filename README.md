# ADC — ADC Group

Marketing website for ADC Group, Ludhiana.
It presents the company's townships and commercial landmarks — Nivasa by Ananta,
Jansukh, Ananta Street and Ananta Enclave — along with the company story,
leadership and contact details.

## Stack

- **TanStack Start** (SSR shell + server entry) with **TanStack Router**
- **React 19**
- **Vite 8** (build and dev server)
- **Nitro** (server build and deployment targets)
- **Tailwind CSS v4**
- **TypeScript**
- Framer Motion, GSAP and Lenis for motion and smooth scrolling
- Radix UI primitives with a local component layer (shadcn-style)

The page tree is rendered client-side by `react-router-dom` inside the TanStack
Start shell; see `src/App.tsx` for the route map.

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:5173
```

## Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR            |
| `npm run build`   | Production build (client + SSR output)        |
| `npm run preview` | Serve the production build locally            |
| `npm run lint`    | Run ESLint                                    |
| `npm run format`  | Format the codebase with Prettier             |

The build is powered by [Nitro](https://nitro.build) and writes to `.output/`
by default (a standalone Node server). On a supported host it detects the
platform at build time and emits that host's native format instead.

## Project structure

```
public/            Static assets served as-is
  brand/           Logos, marks and favicons
  fonts/           Self-hosted web fonts (Satoshi, Trajan Pro, Inter)
  frames/          Hero scroll-sequence frames
  logos/           Project and partner logos
  projects/        Project photography and renders
  team/            Leadership portraits
src/
  App.tsx          Client route map (react-router-dom)
  routes/          TanStack Start shell and server routes
  pages/           One file per page
  components/      Shared UI, sections and the shadcn-style ui/ layer
  lib/
    site.config.ts Single source for contact details, maps, brochures, socials
    projects.ts    Single source for the four project pages
  hooks/           Custom React hooks
  styles.css       Tailwind entry and design tokens
vite.config.ts     Vite + TanStack Start configuration
```

## Editing content

Most client-editable values live in two files, so day-to-day updates do not
require touching components:

- `src/lib/site.config.ts` — phone numbers, email, addresses, map pins,
  brochure links and social handles.
- `src/lib/projects.ts` — the copy, figures, galleries and section order for
  each of the four projects.

To swap an image, drop the new file into the matching `public/` folder and
update its path in the relevant data file.

## Deployment

Nitro targets the host automatically:

- **Vercel** — import the repository at [vercel.com/new](https://vercel.com/new).
  Vercel detects the **TanStack Start** framework preset and builds the app into
  Vercel Functions with no extra configuration. (Locally, `VERCEL=1 npm run build`
  produces the same `.vercel/output`.)
- **Node** — `npm run build` writes a standalone server to `.output/`; run it
  with `node .output/server/index.mjs`.
- **Netlify / Cloudflare** — the build detects those hosts and emits their native
  output as well.

Before going live, update the production domain in `src/lib/site.config.ts` and
the canonical URLs in `public/sitemap.xml` and `public/robots.txt`.

---

Designed and developed by **Opulent Grow** — [opulentgrow.com](https://opulentgrow.com/)
