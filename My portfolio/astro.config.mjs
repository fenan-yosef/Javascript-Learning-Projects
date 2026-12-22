// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://fenan-dev.vercel.app',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: {
    // Small pages: inline the CSS so the first paint needs no extra request.
    inlineStylesheets: 'always',
  },
  image: {
    layout: 'constrained',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
