// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import { locales, defaultLocale } from './src/config/site.ts';

export default defineConfig({
  // Toolbar dev Astro (ikon di bawah layar) disembunyikan; tidak tampil saat presentasi.
  devToolbar: { enabled: false },
  site: 'https://learn.nurizka.com',
  // Output statis: Cloudflare Pages cukup menyajikan folder dist/.
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [mdx(), react()],
  i18n: {
    locales: [...locales],
    defaultLocale,
    // ID tanpa prefix (/information-architecture), EN dengan prefix (/en/information-architecture).
    routing: { prefixDefaultLocale: false },
  },
});
