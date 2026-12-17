import { defineConfig } from 'astro/config';

// The site is published as a project page at https://wizard101-guides.github.io/home/.
// Change `site` and `base` here if the repository or custom domain changes.
export default defineConfig({
  site: 'https://wizard101-guides.github.io',
  base: '/home',
  trailingSlash: 'always',
  compressHTML: true,
});
