import { users } from './users';

export type Post = {
  id: string;
  author: { id: string; name: string; username: string; avatar: string };
  image: string;
  caption: string;
  location?: { name: string; coordinates: [number, number] };
  createdAt: Date;
  likes: number;
  comments: number;
  liked?: boolean;
};

const author = (id: string) => {
  const u = users.find((user) => user.id === id)!;
  return { id: u.id, name: u.name, username: u.username, avatar: u.avatar };
};

export const posts: Post[] = [
  {
    id: '1',
    author: author('101'),
    image: 'https://images.unsplash.com/photo-1579978683768-d0f4e8a7c7fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    caption: 'Total solar eclipse captured from Oregon. Truly a breathtaking moment when the diamond ring effect appeared! #SolarEclipse #Oregon #Astronomy',
    location: { name: 'Oregon, United States', coordinates: [45.5152, -122.6784] },
    createdAt: new Date('2024-04-08T12:00:00'),
    likes: 284,
    comments: 42,
    liked: false,
  },
  {
    id: '2',
    author: author('102'),
    image: 'https://images.unsplash.com/photo-1518066000714-58c45f1a2c0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    caption: 'The lunar eclipse last night was incredible! Captured this with my new telephoto lens. The reddish glow of the Blood Moon was even more vivid in person. #LunarEclipse #BloodMoon #NightSky',
    location: { name: 'Melbourne, Australia', coordinates: [-37.8136, 144.9631] },
    createdAt: new Date('2024-04-02T12:00:00'),
    likes: 512,
    comments: 73,
    liked: true,
  },
  {
    id: '3',
    author: author('103'),
    image: 'https://images.unsplash.com/photo-1464802686167-b939a6910659?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    caption: "A perfect alignment of the sun, moon and Earth. This partial solar eclipse created fascinating crescent shadows under the trees. Nature's own pinhole cameras! #PartialEclipse #NaturePhotography",
    location: { name: 'Madrid, Spain', coordinates: [40.4168, -3.7038] },
    createdAt: new Date('2024-03-25T12:00:00'),
    likes: 347,
    comments: 28,
    liked: false,
  },
  {
    id: '4',
    author: author('104'),
    image: 'https://images.unsplash.com/photo-1613174495872-c4718057500d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    caption: "Caught the ISS transiting during yesterday's eclipse! Years of planning for this 0.8 second moment. Worth every second of preparation! #ISS #Transit #SolarEclipse #Astrophotography",
    location: { name: 'Toronto, Canada', coordinates: [43.6532, -79.3832] },
    createdAt: new Date('2024-04-05T12:00:00'),
    likes: 1251,
    comments: 143,
    liked: false,
  },
  {
    id: '5',
    author: author('105'),
    image: 'https://images.unsplash.com/photo-1605776502818-8d2103f63a25?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    caption: "First attempt at capturing a lunar eclipse with my new telescope! The details of the moon's surface during totality were breathtaking. #LunarEclipse #BloodMoon #Astronomy #FirstLight",
    location: { name: 'Denver, USA', coordinates: [39.7392, -104.9903] },
    createdAt: new Date('2024-04-01T12:00:00'),
    likes: 632,
    comments: 59,
    liked: false,
  },
  {
    id: '6',
    author: author('106'),
    image: 'https://images.unsplash.com/photo-1608178398319-48f814d0750c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    caption: 'My composite of the eclipse progression! Spent hours aligning these shots to show the full journey of the moon across the sun. #SolarEclipse #TimeComposite #Astrophotography',
    location: { name: 'Phoenix, USA', coordinates: [33.4484, -112.074] },
    createdAt: new Date('2024-03-29T12:00:00'),
    likes: 892,
    comments: 87,
    liked: true,
  },
];

/** Hashtags ranked by how many posts use them. */
export const trendingTags = (limit = 5) => {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.caption.match(/#\w+/g) ?? []) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([tag, count]) => ({ tag, count }));
};
