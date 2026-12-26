# Skinny Love — Fashion Brand Website

Official brand website for **Skinny Love**, a women's fashion brand. A responsive, SEO-friendly storefront with a product catalog organized by category, brand pages, a style guide, and links to the brand's marketplace listings.

**Live demo:** https://ruslan-belov.github.io/skinny-love-site/
**Production site:** https://skinny-love.ru

## Features

- **Hero section** with animated brand logo card and calls to action (catalog and marketplace brand page)
- **Product catalog** with category tabs (55 products across 9 categories), showing product counts per category
- **Product cards** with swipeable image galleries, color-variant switching, size selection, and ratings; each product links to its marketplace listing
- **Style guide** (`/guide`) with three articles on choosing dancewear, trends, and fabric care
- **Privacy policy** and **terms of use** pages
- **Cookie consent** banner that remembers the choice in `localStorage`
- **Social links** (Instagram, TikTok, Telegram) in the header/floating panel
- Mobile navigation menu built with a slide-out sheet
- Scroll and entrance animations with Framer Motion
- SEO: metadata, canonical URL, Open Graph/Twitter cards, JSON-LD brand markup, `sitemap.xml`, and `robots.txt`
- Responsive layout for mobile, tablet, and desktop

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, statically generated pages)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/) for animations
- [shadcn/ui](https://ui.shadcn.com) components built on [Base UI](https://base-ui.com)
- [Lucide](https://lucide.dev) icons

The Next.js application lives in the [`web/`](./web) directory. The repository root also contains an earlier static HTML/CSS/JS version of the site.

## Getting started

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # lint
```

Catalog content is stored as static data in `web/src/data/products.json`; guide articles are in `web/src/data/guides.ts`.

## Deployment

The production site is deployed on Vercel. The live demo above is a static export of the Next.js app hosted on GitHub Pages (the `gh-pages` branch).
