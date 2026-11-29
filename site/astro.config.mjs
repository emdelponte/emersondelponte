// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL / BASE_PATH can be overridden at build time, e.g. to publish under
// https://emdelponte.github.io/emersondelponte/ before the custom domain is switched over.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://emersondelponte.com',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
  integrations: [sitemap()],
  prefetch: { prefetchAll: true },
});
