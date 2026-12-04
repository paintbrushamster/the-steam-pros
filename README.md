# The Steam Pros - thesteampros.com

Static site built with Astro. Replaces the WordPress site. Deployed as the
Cloudflare Worker named `the-steam-pros` (Workers Static Assets).

## Develop and deploy

- `npm install`
- `npm run dev` for a local preview
- `npm run build` writes the site to `dist/`
- `npx wrangler deploy` ships `dist/` to the Worker

If the Worker is connected to this repo in Cloudflare (Workers Builds), a
push to `main` builds and deploys on its own. Build command: `npm run build`.
Build output directory: `dist`.

## Where things live

- `src/config.ts` is the single source of truth: phone, address, hours,
  booking link, services, service areas, and location pages. Change a fact
  there and it changes everywhere, including the schema markup.
- `src/layouts/Base.astro` holds the sticky header (nav + Book Online),
  the footer, the mobile Call/Book bar, and the LocalBusiness schema.
- Pages are generated from the config data: one page per service and one
  per real location. No template-swapped town pages.
- `public/_redirects` carries the WordPress-era addresses to their new
  homes. It takes effect when the domain points here.
- `public/robots.txt` welcomes search and AI crawlers on purpose.

## Open items before launch

1. Web3Forms key: get a free access key at web3forms.com for
   TheSteamCleanPros@gmail.com and set `web3formsKey` in `src/config.ts`.
   The contact form shows a phone-first message until then.
2. Images: pages currently load photos from the live WordPress site.
   Before the DNS flip, move the photos into `public/images/` and update
   the paths, so nothing depends on the old hosting.
3. Blog: done 2026-12-04. 28 posts ported under /blog/ with their text as
   published; the old addresses redirect to the new ones.
4. Reviews: done 2026-12-04. All 32 testimonials from the old site are on
   the Reviews page, word for word.

## Launch order (do not skip)

1. Finish the open items.
2. Point the domain at the Worker (DNS flip, Katrina's domain access).
3. Submit the new sitemap in Google Search Console.
4. Watch redirects and rankings for the first week.
5. Only then cancel the old hosting and SEO contract.
