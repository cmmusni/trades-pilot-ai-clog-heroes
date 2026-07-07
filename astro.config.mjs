import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://clogheroes.com',
  output: 'static',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
  image: {
    // Enable sharp for WebP/AVIF optimization
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
  build: {
    // Inline stylesheets smaller than 4kb
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      // Optimize CSS
      cssMinify: 'lightningcss',
    },
  },
});
