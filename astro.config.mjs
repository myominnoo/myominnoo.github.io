import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site is built to dist/. Pagefind adds its search index after the build.
export default defineConfig({
  site: 'https://myominnoo.github.io',
  output: 'static',
  // The sitemap leaves out the test page and the 404 page.
  integrations: [sitemap({ filter: (page) => !page.includes('/tokens/') && !page.includes('/404') })],
});
