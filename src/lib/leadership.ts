import people from '../data/leadership.json';

export type LeaderRole = 'Pastor' | 'Elder' | 'Deacon';

export type Leader = {
  order: number;
  slug: string;
  role: LeaderRole;
  name: string;
  shortName?: string;
  bio: string[];
  /** Reserved for a future portrait; the source publishes none. */
  photo: string | null;
  source: string;
};

export const leaders = (people as Leader[])
  .slice()
  .sort((a, b) => a.order - b.order);

export function hasBio(person: Leader): boolean {
  return Array.isArray(person.bio) && person.bio.some((paragraph) => paragraph.trim().length > 0);
}

export const leadersWithBio = leaders.filter(hasBio);

/** Name shown on the person’s own page: the form the church uses there. */
export function detailName(person: Leader): string {
  return person.shortName ?? person.name;
}

export function leaderPath(slug: string): string {
  return `/leadership/${slug}/`;
}

export const leaderGroups: { role: LeaderRole; heading: string; directoryTitle: string }[] = [
  { role: 'Pastor', heading: 'Pastor', directoryTitle: 'Pastor' },
  { role: 'Elder', heading: 'Elders: Shepherding with care', directoryTitle: 'Elders' },
  { role: 'Deacon', heading: 'Deacons: Serving with love', directoryTitle: 'Deacons' },
];

export function groupLeaders(role: LeaderRole): Leader[] {
  return leaders.filter((person) => person.role === role);
}

export function neighbours(
  slug: string,
): { previous: Leader | null; next: Leader | null } | null {
  const index = leadersWithBio.findIndex((person) => person.slug === slug);
  if (index === -1) return null;
  return {
    previous: index > 0 ? leadersWithBio[index - 1] : null,
    next: index < leadersWithBio.length - 1 ? leadersWithBio[index + 1] : null,
  };
}
