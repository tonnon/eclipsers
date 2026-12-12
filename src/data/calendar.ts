export type EclipseType = 'solar' | 'lunar';
export type EclipseKind = 'total' | 'annular' | 'partial';

export type EclipseEvent = {
  id: number;
  title: string;
  /** Approximate time of greatest eclipse (UTC). */
  date: Date;
  type: EclipseType;
  kind: EclipseKind;
  visibility: string[];
  /** Longest totality / annularity, when it applies. */
  duration?: string;
  description: string;
  image: string;
};

const IMG = {
  solar: 'https://images.unsplash.com/photo-1613174495872-c4718057500d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  ring: 'https://images.unsplash.com/photo-1608178398319-48f814d0750c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  diamond: 'https://images.unsplash.com/photo-1579978683768-d0f4e8a7c7fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  lunar: 'https://images.unsplash.com/photo-1605776502818-8d2103f63a25?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
  bloodMoon: 'https://images.unsplash.com/photo-1518066000714-58c45f1a2c0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
};

const utc = (y: number, m: number, d: number, h = 0, min = 0) =>
  new Date(Date.UTC(y, m - 1, d, h, min));

export const eclipseEvents: EclipseEvent[] = [
  {
    id: 1,
    title: 'Annular Solar Eclipse',
    date: utc(2026, 2, 17, 12, 12),
    type: 'solar',
    kind: 'annular',
    visibility: ['Antarctica', 'Southern Africa (partial)', 'Southern South America (partial)'],
    duration: '2m 20s',
    description: 'A remote "ring of fire" visible in full only from Antarctica.',
    image: IMG.ring,
  },
  {
    id: 2,
    title: 'Total Lunar Eclipse',
    date: utc(2026, 3, 3, 11, 33),
    type: 'lunar',
    kind: 'total',
    visibility: ['East Asia', 'Australia', 'Pacific', 'Americas'],
    duration: '58m',
    description: 'A Blood Moon visible across the Pacific Rim, with close to an hour of totality.',
    image: IMG.bloodMoon,
  },
  {
    id: 3,
    title: 'Total Solar Eclipse',
    date: utc(2026, 8, 12, 17, 46),
    type: 'solar',
    kind: 'total',
    visibility: ['Greenland', 'Iceland', 'Northern Spain', 'Europe (partial)'],
    duration: '2m 18s',
    description: 'The first total solar eclipse visible from mainland Europe since 1999, setting over Spain.',
    image: IMG.diamond,
  },
  {
    id: 4,
    title: 'Partial Lunar Eclipse',
    date: utc(2026, 8, 28, 4, 13),
    type: 'lunar',
    kind: 'partial',
    visibility: ['Americas', 'Europe', 'Africa'],
    description: 'A deep partial eclipse: almost the whole Moon slides into Earth\'s shadow.',
    image: IMG.lunar,
  },
  {
    id: 5,
    title: 'Annular Solar Eclipse',
    date: utc(2027, 2, 6, 16, 0),
    type: 'solar',
    kind: 'annular',
    visibility: ['Chile', 'Argentina', 'Uruguay', 'West Africa'],
    duration: '7m 51s',
    description: 'A long ring of fire crossing South America and the Atlantic before reaching West Africa.',
    image: IMG.ring,
  },
  {
    id: 6,
    title: 'Total Solar Eclipse',
    date: utc(2027, 8, 2, 10, 7),
    type: 'solar',
    kind: 'total',
    visibility: ['Southern Spain', 'North Africa', 'Egypt', 'Saudi Arabia'],
    duration: '6m 23s',
    description: 'One of the longest totalities of the century, peaking near Luxor, Egypt.',
    image: IMG.solar,
  },
  {
    id: 7,
    title: 'Partial Lunar Eclipse',
    date: utc(2028, 1, 12, 4, 13),
    type: 'lunar',
    kind: 'partial',
    visibility: ['Americas', 'Europe', 'Africa'],
    description: 'A shallow partial eclipse — a small bite taken out of the Moon.',
    image: IMG.lunar,
  },
  {
    id: 8,
    title: 'Annular Solar Eclipse',
    date: utc(2028, 1, 26, 15, 8),
    type: 'solar',
    kind: 'annular',
    visibility: ['Ecuador', 'Peru', 'Brazil', 'Portugal', 'Spain'],
    duration: '10m 27s',
    description: 'A very long annular eclipse that ends at sunset over the Iberian Peninsula.',
    image: IMG.ring,
  },
  {
    id: 9,
    title: 'Total Solar Eclipse',
    date: utc(2028, 7, 22, 2, 56),
    type: 'solar',
    kind: 'total',
    visibility: ['Australia', 'New Zealand'],
    duration: '5m 10s',
    description: 'Totality sweeps across Australia — including Sydney — and New Zealand\'s South Island.',
    image: IMG.diamond,
  },
  {
    id: 10,
    title: 'Total Lunar Eclipse',
    date: utc(2028, 12, 31, 16, 52),
    type: 'lunar',
    kind: 'total',
    visibility: ['Europe', 'Asia', 'Australia', 'Africa'],
    description: 'A New Year\'s Eve Blood Moon for much of the Eastern Hemisphere.',
    image: IMG.bloodMoon,
  },
];

/** Eclipse dates are conventionally given in UTC. */
export const formatEclipseDate = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });

/** The eclipse's UTC calendar day as a local Date (for the month picker). */
export const eclipseDay = (event: EclipseEvent) =>
  new Date(event.date.getUTCFullYear(), event.date.getUTCMonth(), event.date.getUTCDate());

export const upcomingEclipses = (now: Date = new Date()) =>
  eclipseEvents
    .filter((e) => e.date.getTime() >= now.getTime())
    .sort((a, b) => a.date.getTime() - b.date.getTime());

export const pastEclipses = (now: Date = new Date()) =>
  eclipseEvents
    .filter((e) => e.date.getTime() < now.getTime())
    .sort((a, b) => b.date.getTime() - a.date.getTime());
