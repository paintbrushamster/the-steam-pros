import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site. Built output in dist/ is served by the Cloudflare Worker
// named "the-steam-pros" (see wrangler.toml, Workers Static Assets).
export default defineConfig({
  site: 'https://thesteampros.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
