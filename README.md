# Premjith's Cyber Portfolio

A Vite + React portfolio site with a hardware-inspired visual style, responsive layouts, and animated project showcases.

## Stack

- React 19
- Vite 6
- Tailwind CSS 4
- Motion
- Lucide React
- TypeScript

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Local Development

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:3000`.

## Production Build

```bash
npm run build
```

The production output is generated in `dist/`.

## Vercel Deployment

This project is configured for static deployment on Vercel.

- Framework preset: `Vite`
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- Node version: `20.x` or newer

After importing the repository into Vercel, the default settings should work automatically because [`vercel.json`](./vercel.json) already matches the Vite build output.

## Notes

- No environment variables are required for the current portfolio build.
- Static media files used by the app live in `public/` so they are copied into the final Vite build correctly.
