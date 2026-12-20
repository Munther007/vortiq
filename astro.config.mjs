import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://munther007.github.io',
  base: '/vortiq',
  // "preserve" keeps the public address /vortiq/privacy.html, which the app and store listing link to,
  // and gives each language a folder: /vortiq/fr/
  build: { format: 'preserve', inlineStylesheets: 'always' },
  vite: { plugins: [tailwindcss()] },
});
