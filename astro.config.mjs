// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // TODO: replace with your real URL (Netlify subdomain or custom domain).
  // Used for canonical links, Open Graph URLs, the sitemap and robots.txt.
  site: 'https://example.com',
  integrations: [sitemap()],
});
