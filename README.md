# Aureon Visuals — Creative Studio Website

Redesigned editorial portfolio and studio experience for **Aureon Visuals** (*Where Precision Meets Prestige.*), built with React, TypeScript, Vite, Tailwind CSS, GSAP (`ScrollTrigger`, `SplitText`, `Flip`), and Lenis.

## Running Locally

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Type-check with `tsc -b` and build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run ESLint across the codebase
- `npm run test` — Run the Playwright verification suite (`tests/site.spec.ts`)

## Optional Media Upgrades

All six portfolio projects (`src/data/projects.ts`) preserve their existing Google Drive file IDs with click-to-load playback and direct external Google Drive fallback links. When dedicated compressed MP4/WebM previews and poster images become available, add `localVideoSrc` and `posterSrc` on any project entry in `src/data/projects.ts` to activate native HTML5 `<video>` playback automatically.

## Deploying to Vercel

`vercel.json` configures Vite (`npm run build`, output directory `dist`). Connect the repository in Vercel or run `vercel` from the project root.

