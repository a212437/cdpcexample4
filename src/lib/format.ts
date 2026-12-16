const longDate = new Intl.DateTimeFormat('en-MY', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const shortDate = new Intl.DateTimeFormat('en-MY', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

function asUtcDate(value: string): Date {
  return new Date(`${value.slice(0, 10)}T00:00:00Z`);
}

export function formatDate(value: string, style: 'long' | 'short' = 'long'): string {
  return (style === 'long' ? longDate : shortDate).format(asUtcDate(value));
}

export function isoDate(value: string): string {
  return value.slice(0, 10);
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function roleGroup(role: string): string {
  return role === 'Pastor' ? 'Pastor' : `${role}s`;
}
