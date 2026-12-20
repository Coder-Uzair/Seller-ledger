import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://sellerledger-cct.pages.dev',
  output: 'static',
  integrations: [react(), tailwind({ applyBaseStyles: false }), sitemap()],
});
