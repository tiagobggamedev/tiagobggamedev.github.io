// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://tiagobggamedev.github.io',
  // base: '/'  // user site (tiagobggamedev.github.io). For a project repo instead, set base: '/<repo-name>'.
  vite: {
    plugins: [tailwindcss()]
  }
});