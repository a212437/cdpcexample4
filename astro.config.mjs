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
    '/who/leadership': `${base}/leadership/`,
    '/about/leadership': `${base}/leadership/`,
    '/who/leadership/pastor-josh-ng': `${base}/leadership/josh-ng/`,
    '/who/leadership/elder-lee-han-meng': `${base}/leadership/lee-han-meng/`,
    '/who/leadership/elder-victor-selvarajah': `${base}/leadership/victor-selvarajah/`,
    '/who/leadership/elder-rodney-toh': `${base}/leadership/rodney-toh/`,
    '/who/leadership/elder-joseph-tan': `${base}/leadership/joseph-tan/`,
    '/who/leadership/deacon-andrew-goh': `${base}/leadership/andrew-goh/`,
    '/who/leadership/deacon-lee-yew-kong': `${base}/leadership/lee-yew-kong/`,
    '/who/leadership/deacon-lee-chun-chung': `${base}/leadership/lee-chun-chung/`,
    '/who/leadership/deacon-hon-sir-neng': `${base}/leadership/hon-sir-neng/`,
    '/who/leadership/deacon-ivan-se-hoo': `${base}/leadership/ivan-se-hoo/`,
    '/who/leadership/deacon-enoch-chew': `${base}/leadership/enoch-chew/`,
    '/who/leadership/deacon-isaac-khoo': `${base}/leadership/isaac-khoo/`,
    '/who/leadership/deacon-cassandra-chung': `${base}/leadership/cassandra-chung/`,
    '/what-we-believe': `${base}/beliefs/`,
    '/when-we-gather': `${base}/worship/`,
    '/visit': `${base}/where-we-gather/`,
    '/when/calendar': `${base}/events/`,
    '/sermon': `${base}/sermons/`,
  },
});
