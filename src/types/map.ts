export interface SightingLocation {
  id: number;
  postId: string;
  title: string;
  location: string;
  /** [lng, lat] */
  coordinates: [number, number];
  date: string;
  image: string;
  author: { name: string; avatar: string };
}
