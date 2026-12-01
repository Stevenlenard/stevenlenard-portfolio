# Steven Lenard E. Espaldon — Portfolio

Personal portfolio for an aspiring IT support specialist and developer in Batangas, Philippines. It features Steven’s BS Information Technology studies, work experience and awards, and interactive demos of his GIS garbage truck tracker, IoT smart trash bin, and Flutter rental management system.

The site uses TanStack Start, React, TypeScript, Vite, and Tailwind CSS. The editable portfolio content lives in `src/data/portfolio.ts`; routes are in `src/routes`, and the portrait and crawl files are in `public`.

## Run locally

Use Node.js 24 and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. Run `pnpm test` for the automated tests and `pnpm run build` for a production build.

## Deploy on Netlify

The production URL is `https://stevenlenard-portfolio.netlify.app/`. The Netlify project is linked to `Stevenlenard/stevenlenard-portfolio` with `main` as its production branch. Once the source changes are merged into `main`, pushes to that branch trigger production deploys. The root `netlify.toml` sets Node 24, `pnpm run build`, and the `dist/client` publish directory. The TanStack Start Vite adapter packages the server renderer on Netlify; no manual upload is needed.

## Verify in Google Search Console

1. Make the production site public and confirm the homepage opens without signing in.
2. Add `https://stevenlenard-portfolio.netlify.app/` as a **URL-prefix** property in Search Console. Choose **HTML file**, put Google's downloaded verification file in `public/` without changing its name or contents, and deploy. Select **Verify** once the file is publicly reachable. Keep the file in place to retain verification.
3. Submit `sitemap.xml` under **Sitemaps**. Use **URL Inspection** on the homepage to test the live URL and request indexing.
4. Check **Page indexing** and **Performance** for indexing status and searches for your name. Sitemap submission and an indexing request do not guarantee inclusion or ranking.
