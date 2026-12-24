import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://reportmate.app',
  output: 'static',
  // Keeps the spaces between inline elements that the newer JSX-style default drops.
  compressHTML: true,
});
