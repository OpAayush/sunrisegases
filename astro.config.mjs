import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  output: 'static',
  adapter: cloudflare({
    imageService: 'compile',
  }),
  site: 'https://sunrisegases.com',
  trailingSlash: 'always',
  compressHTML: true,
  prefetch: false,
  build: {
    inlineStylesheets: 'always',
  },
});
