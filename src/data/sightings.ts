import { SightingLocation } from '@/types/map';
import { posts } from './posts';

const kindOf = (caption: string) => {
  if (/ISS|transit/i.test(caption)) return 'ISS Transit';
  if (/partial/i.test(caption)) return 'Partial Solar Eclipse';
  if (/lunar|blood moon/i.test(caption)) return 'Lunar Eclipse';
  return 'Solar Eclipse';
};

/** Every geotagged post becomes a sighting on the map. */
export const sightings: SightingLocation[] = posts
  .filter((post) => post.location)
  .map((post, index) => ({
    id: index + 1,
    postId: post.id,
    title: kindOf(post.caption),
    location: post.location!.name,
    // [lng, lat]
    coordinates: [post.location!.coordinates[1], post.location!.coordinates[0]],
    date: post.createdAt.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    image: post.image,
    author: { name: post.author.name, avatar: post.author.avatar },
  }));
