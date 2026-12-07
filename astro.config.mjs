import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The site is built to dist/. Pagefind adds its search index after the build.
export default defineConfig({
  site: 'https://myominnoo.github.io',
  output: 'static',
  // The sitemap leaves out the test page and the 404 page.
  // Old web addresses. Each one becomes a small page that sends the visitor to the new page.
  // The two old .html files are plain files in public/.
  redirects: {
    '/academic': '/#academic',
    '/work': '/#work',
    '/about': '/#principles',
    '/projects': '/#work',
    '/blog': '/',
    '/r-shiny': '/#work',
  },
  integrations: [sitemap({ filter: (page) => !page.includes('/tokens/') && !page.includes('/404') && !/\/(academic|work|about|projects|blog|r-shiny)\/?$/.test(page) })],
});
