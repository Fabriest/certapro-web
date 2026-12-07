import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://certapro.example', // PLACEHOLDER: dominio real
  integrations: [sitemap()],
});
