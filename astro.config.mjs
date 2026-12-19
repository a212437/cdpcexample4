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
  // Astro does not add `base` to redirect destinations, so include it here to keep
  // GitHub Pages redirects inside /cdpcexample4/.
  redirects: {
    '/index.php': `${base}/`,
    '/who-we-are': `${base}/about/`,
    '/who/leadership': `${base}/about/leadership/`,
    '/what-we-believe': `${base}/beliefs/`,
    '/when-we-gather': `${base}/worship/`,
    '/visit': `${base}/where-we-gather/`,
    '/when/calendar': `${base}/events/`,
    '/sermon': `${base}/sermons/`,
  },
});
