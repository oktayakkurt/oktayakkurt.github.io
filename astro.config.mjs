// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Yayınlarken kendi alan adınızı yazın (GitHub Pages için aşağıya bakın).
  site: 'https://oktayakkurt.github.io',
  // Stiller her sayfanın içine gömülür: GitHub Pages bir sayfayı 10 dakika önbellekte tutar; önbellekteki
  // eski bir sayfa, sonraki yayında silinen hash'li bir CSS dosyasını isteyip stilsiz açılmasın.
  build: { inlineStylesheets: 'always' },
  i18n: {
    defaultLocale: 'tr',
    locales: ['tr', 'en'],
    routing: {
      prefixDefaultLocale: false, // TR => "/", EN => "/en/"
    },
  },
});
