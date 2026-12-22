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

export type NavGroup = {
  label: string;
  links: NavItem[];
};

export const exploreLinks: NavItem[] = [
  { label: 'Who we are', href: '/about/' },
  { label: 'What we believe', href: '/beliefs/' },
  { label: 'Leadership', href: '/leadership/' },
  { label: 'Sermons', href: '/sermons/' },
  { label: 'News', href: '/news/' },
  { label: 'Contact', href: '/contact/' },
];

export const gatherLinks: NavItem[] = [
  { label: 'Worship', href: '/worship/' },
  { label: 'Events', href: '/events/' },
  { label: 'Where we gather', href: '/where-we-gather/' },
  { label: 'Children’s library', href: '/childrens-library/' },
];

export const navGroups: NavGroup[] = [
  { label: 'Explore', links: exploreLinks },
  { label: 'Gather', links: gatherLinks },
];

export const footerGroups: { title: string; links: NavItem[] }[] = navGroups.map(
  (group) => ({
    title: group.label,
    links: group.links,
  }),
);

export { BASE_PATH, SITE_ORIGIN };
