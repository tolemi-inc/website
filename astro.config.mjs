// @ts-check
import { defineConfig } from 'astro/config';
import netlify from '@astrojs/netlify';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import keystatic from '@keystatic/astro';

// https://astro.build/config
export default defineConfig({
  // Used for canonical, Open Graph and sitemap URLs. Fixed, not read from the
  // environment: the Netlify copy of the site must also point to www.
  site: 'https://www.tolemi.com',
  output: 'server',
  adapter: netlify(),
  integrations: [
    react(),
    keystatic(),
    // Leave out the CMS login and pages marked noindex.
    sitemap({ filter: (page) => !/\/(cms|keystatic|team)(\/|$)/.test(new URL(page).pathname) }),
  ],
  vite: {
    plugins: [tailwindcss()],
    cacheDir: '/tmp/vite-cache',
    optimizeDeps: {
      exclude: ['@keystatic/astro']
    }
  }
});
