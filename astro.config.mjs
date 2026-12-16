import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = 'https://a212437.github.io';
const base = '/cdpcexample4';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => {
        const path = page.replace(site, '');
        return !path.includes('/search/') && !path.includes('/404');
      },
    }),
  ],
  redirects: {
    '/index.php': '/',
    '/who-we-are': '/about/',
    '/who/leadership': '/about/leadership/',
    '/what-we-believe': '/beliefs/',
    '/when-we-gather': '/worship/',
    '/where-we-gather': '/visit/',
    '/when/calendar': '/events/',
    '/sermon': '/sermons/',
  },
});
