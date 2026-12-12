export type UserProfile = {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  location: string;
  website?: string;
  joined: Date;
  followers: number;
  following: number;
};

export const users: UserProfile[] = [
  {
    id: '101',
    name: 'Alex Stargazer',
    username: 'alexstargazer',
    avatar: 'https://i.pravatar.cc/150?img=3',
    bio: 'Astrophotographer and eclipse chaser. Traveled to 8 countries for celestial events. Canon EOS R5 + Celestron EdgeHD 8".',
    location: 'Oregon, United States',
    website: 'alexstargazer.com',
    joined: new Date('2023-01-14T12:00:00'),
    followers: 1245,
    following: 368,
  },
  {
    id: '102',
    name: 'Maria Light',
    username: 'marialight',
    avatar: 'https://i.pravatar.cc/150?img=5',
    bio: 'Night-sky photographer from Melbourne. Blood Moons are my favourite subject.',
    location: 'Melbourne, Australia',
    joined: new Date('2023-06-02T12:00:00'),
    followers: 2310,
    following: 412,
  },
  {
    id: '103',
    name: 'Carlos Stellar',
    username: 'carlosstellar',
    avatar: 'https://i.pravatar.cc/150?img=7',
    bio: 'Science teacher. I love showing kids pinhole projections during partial eclipses.',
    location: 'Madrid, Spain',
    joined: new Date('2024-02-20T12:00:00'),
    followers: 864,
    following: 290,
  },
  {
    id: '104',
    name: 'Luna Eclipse',
    username: 'lunaeclipse',
    avatar: 'https://i.pravatar.cc/150?img=9',
    bio: 'Transit hunter. ISS, planes, birds — if it crosses the Sun, I will plan for it.',
    location: 'Toronto, Canada',
    joined: new Date('2022-11-08T12:00:00'),
    followers: 5120,
    following: 198,
  },
  {
    id: '105',
    name: 'Stella Nova',
    username: 'stellanova',
    avatar: 'https://i.pravatar.cc/150?img=11',
    bio: 'New to astrophotography, learning one clear night at a time.',
    location: 'Denver, USA',
    joined: new Date('2024-03-11T12:00:00'),
    followers: 342,
    following: 501,
  },
  {
    id: '106',
    name: 'Orion Hunter',
    username: 'orionhunter',
    avatar: 'https://i.pravatar.cc/150?img=13',
    bio: 'Composite and time-lapse nerd. Every eclipse is a sequence waiting to happen.',
    location: 'Phoenix, USA',
    joined: new Date('2023-09-30T12:00:00'),
    followers: 1789,
    following: 233,
  },
];

export const getUser = (id: string | undefined) => users.find((u) => u.id === id);
