// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Yayınlarken kendi alan adınızı yazın (GitHub Pages için aşağıya bakın).
  site: 'https://oktayakkurt.github.io',
  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'en'],
    routing: {
      prefixDefaultLocale: false, // TR => "/", EN => "/en/"
    },
  },
});
