# Vaibhav Saini — SocialMoon Field Notes

A single-page founder portfolio for **Vaibhav Saini**, built around SocialMoon and BPOlytix. The design is an editorial "orbital field notes" system: ink, bone, cobalt, and vermilion; precise off-axis layouts; motion used only to signal momentum.

## Stack

- **Vite 8** + **React 19**
- **Tailwind CSS 4** with a custom design system in `client/src/index.css`
- **Framer Motion** for scroll reveals
- **wouter** for the minimal client-side route setup
- **Express** for the optional production static server

## Development

```bash
npm install
npm run dev
```

The dev server runs at [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run check   # TypeScript
npm run build   # client -> dist/public, server -> dist/index.js
npm start       # serve the production build
```

## Project layout

```text
client/
  index.html              document metadata, Open Graph, JSON-LD
  src/
    App.tsx               route shell and providers
    pages/Home.tsx        the portfolio page
    components/brand/     SocialMoon mark, logo, and BPOlytix alliance plate
    index.css             the full design system
public/
  brand/                  processed brand assets, icons, and social card
  *.webp                  optimized case-study photography
assets/source/            original full-resolution artwork
server/index.ts           static production server
```

## Brand assets

The supplied SocialMoon and BPOlytix artwork is preserved in `public/brand/`:

- `socialmoon-mark.png` — transparent mark used in the navigation and hero
- `socialmoon-logo.png` — transparent stacked logo used in the footer
- `bpolytix-socialmoon-banner.jpg` — combined partnership lockup shown as a brand plate

The original uploads are kept in `assets/source/` for reference and are not part of the deployed bundle.

## Deploy

`vercel.json` is configured for the Vite static build (`dist/public`). Any static host works; `npm run build` is the only required step.
