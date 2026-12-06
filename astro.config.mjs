import { defineConfig } from 'astro/config';

// The site is built to dist/. Pagefind adds its search index after the build.
export default defineConfig({
  site: 'https://myominnoo.github.io',
  output: 'static',
});
