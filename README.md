# Game Developer Portfolio

Astro + Tailwind portfolio.

## Local

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Update content

- Projects: `src/data/projects/*.json`
- Personal info / CV: `src/data/site.ts`
- Images: place under `public/` and reference with `/...` (helper `src/utils/paths.ts`).

## Deploy (GitHub Pages)

1. Push to `main`.
2. Settings → Pages → Source: GitHub Actions.
3. Workflow builds and deploys automatically.