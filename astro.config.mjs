import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

export default defineConfig({
  site: process.env.SITE_URL || 'https://kpml.net',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [icon({ include: { heroicons: ['cube-transparent'] } })],
  vite: {
    plugins: [tailwindcss()],
  },
});
