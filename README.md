# Steven Lenard E. Espaldon — Portfolio

Personal portfolio for an aspiring IT support specialist and developer in Batangas, Philippines.

## Run locally

Use Node.js 24 and pnpm 10.

```sh
pnpm install
pnpm dev
```

Open `http://localhost:3000`. Run `pnpm test` and `pnpm run build` before deploying.

## Deploy on Vercel

The repository is configured for Vercel with TanStack Start and Nitro.

1. Import `Stevenlenard/stevenlenard-portfolio` in Vercel.
2. Keep the framework preset as Vite.
3. Use `pnpm install` and `pnpm run build`.
4. Deploy the `main` branch.

After deployment, replace the URL below with the final Vercel or custom-domain URL if it changes:

- `https://stevenlenard-portfolio.vercel.app/`

## Google Search Console

1. Add the deployed URL as a URL-prefix property.
2. Verify ownership.
3. Submit `/sitemap.xml`.
4. Use URL Inspection and request indexing for `/`.

Indexing and ranking are not guaranteed and may take time.
