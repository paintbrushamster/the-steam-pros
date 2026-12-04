import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site. Built output in dist/ is served by the Cloudflare Worker
// named "the-steam-pros" (see wrangler.toml, Workers Static Assets).
export default defineConfig({
  site: 'https://thesteampros.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
  // Facebook post photos are downloaded at build time and served from the
  // site, since Facebook's own image links expire.
  // FB_GRAPH_BASE points the build at a local test server instead of Facebook.
  image: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.fbcdn.net' },
      ...(process.env.FB_GRAPH_BASE ? [{ protocol: 'http', hostname: 'localhost' }] : []),
    ],
  },
});
