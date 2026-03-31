# Sweet Second Home Pre-School Frontend

Premium preschool website frontend built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, Swiper.js, and Lottie.

## Quick Start

1. Install dependencies

```bash
npm install --include=dev
```

2. Run development server

```bash
npm run dev
```

3. Open browser

```text
http://localhost:3000
```

## Production Checks

```bash
npx tsc --noEmit --incremental false
npm run lint
npm run build
```

## Routes

- `/` Home
- `/admissions`
- `/programs`
- `/gallery`
- `/contact`

## Notes

- Lottie assistant is loaded client-side via `components/ui/animal-assistant-loader.tsx`.
- Placeholder content is centralized in `data/site-data.ts`.
- Curated jungle/cartoon SVG assets are in `public/images/curated/` (generated via `public/images/curated/generate-assets.sh`).
- Replace text/content as needed before launch.

## Asset Pack Switch

Use these commands to toggle visual illustration packs while keeping the same image paths:

```bash
bash scripts/switch-asset-pack.sh v1
bash scripts/switch-asset-pack.sh v2
```

- `v1`: first curated set
- `v2`: premium polished set (currently active)
