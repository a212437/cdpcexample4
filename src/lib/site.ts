import { BASE_PATH, SITE_ORIGIN } from '../data/church';

export const base = import.meta.env.BASE_URL;
export const baseWithoutSlash = base.replace(/\/$/, '');

/**
 * Turn a root-relative site path into a GitHub Pages-safe URL.
 * External URLs, mail links and fragments are returned unchanged.
 */
export function href(path = '/'): string {
  if (/^(?:[a-z]+:|\/\/|#)/i.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  return `${base}${clean}`;
}

export function absoluteUrl(path = '/'): string {
  return new URL(href(path), SITE_ORIGIN).href;
}

export function currentPath(pathname: string): string {
  if (pathname === baseWithoutSlash) return '/';
  if (pathname.startsWith(`${baseWithoutSlash}/`)) {
    return pathname.slice(baseWithoutSlash.length) || '/';
  }
  return pathname || '/';
}

export function sectionOf(pathname: string): string {
  const path = currentPath(pathname);
  return path.split('/').filter(Boolean)[0] ?? '';
}

export type NavItem = {
  label: string;
  href: string;
};

export const primaryLinks: NavItem[] = [
  { label: 'Beliefs', href: '/beliefs/' },
  { label: 'Worship', href: '/worship/' },
  { label: 'Sermons', href: '/sermons/' },
  { label: 'Events', href: '/events/' },
  { label: 'Visit', href: '/visit/' },
];

export const aboutLinks: NavItem[] = [
  { label: 'About', href: '/about/' },
  { label: 'Leadership', href: '/about/leadership/' },
  { label: 'Children’s Library', href: '/childrens-library/' },
  { label: 'News', href: '/news/' },
  { label: 'Contact', href: '/contact/' },
];

export const footerGroups: { title: string; links: NavItem[] }[] = [
  {
    title: 'Visit',
    links: [
      { label: 'Plan your visit', href: '/visit/' },
      { label: 'Worship', href: '/worship/' },
      { label: 'Events', href: '/events/' },
      { label: 'Children’s Library', href: '/childrens-library/' },
      { label: 'Contact', href: '/contact/' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'About', href: '/about/' },
      { label: 'Leadership', href: '/about/leadership/' },
      { label: 'Beliefs', href: '/beliefs/' },
      { label: 'Sermons', href: '/sermons/' },
      { label: 'News', href: '/news/' },
    ],
  },
  {
    title: 'Site',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Search', href: '/search/' },
      { label: 'Privacy', href: '/privacy/' },
    ],
  },
];

export { BASE_PATH, SITE_ORIGIN };
