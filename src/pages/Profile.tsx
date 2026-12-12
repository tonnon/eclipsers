import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CalendarDays, Camera, Heart, Link as LinkIcon, MapPin, MessageCircle, Pencil, Share2 } from 'lucide-react';
import EclipseOrb from '@/components/common/EclipseOrb';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getUser, posts } from '@/data';
import { initialsOf, useCurrentUser } from '@/hooks/useCurrentUser';
import { compactNumber, shareLink } from '@/lib/share';

type ProfileView = {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  location: string;
  website: string;
  joined?: Date;
  followers: number;
  following: number;
};

const websiteHref = (site: string) => (/^https?:\/\//i.test(site) ? site : `https://${site}`);
const websiteLabel = (site: string) => site.replace(/^https?:\/\//i, '').replace(/\/$/, '');

const Stat: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div>
    <span className="font-display text-lg font-semibold tabular-nums">{compactNumber(value)}</span>{' '}
    <span className="text-sm text-muted-foreground">{label}</span>
  </div>
);

const Profile: React.FC = () => {
  const { id } = useParams();
  const me = useCurrentUser();
  const [following, setFollowing] = useState(false);

  const isMe = !id || id === me.id;
  const other = isMe ? undefined : getUser(id);

  if (!isMe && !other) {
    return (
      <div className="mx-auto max-w-md py-24 text-center">
        <h1 className="text-2xl font-bold">Profile not found</h1>
        <p className="mt-2 text-muted-foreground">This eclipse chaser doesn't exist, or the link is wrong.</p>
        <Button asChild className="mt-6">
          <Link to="/">Back to feed</Link>
        </Button>
      </div>
    );
  }

  const profile: ProfileView = other
    ? { ...other, website: other.website ?? '' }
    : { ...me, followers: 0, following: 0 };

  const userPosts = posts.filter((p) => p.author.id === profile.id);
  const places = [...new Set(userPosts.map((p) => p.location?.name).filter(Boolean))] as string[];
  const cover = userPosts[0]?.image;

  return (
    <div className="mx-auto max-w-4xl">
      {/* Cover */}
      <div className="relative h-40 overflow-hidden rounded-3xl border border-white/[0.07] md:h-56">
        <div className="absolute inset-0 bg-gradient-to-br from-eclipse-600/70 via-eclipse-800 to-corona/40" />
        {cover && <img src={cover} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-luminosity" />}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <EclipseOrb className="absolute right-8 top-6 w-16 opacity-90 [--orb-blur:9px] md:right-12 md:top-10 md:w-24 md:[--orb-blur:12px]" />
      </div>

      {/* Identity */}
      <section className="relative px-2 md:px-6">
        <div className="-mt-12 flex flex-wrap items-end justify-between gap-4 md:-mt-16">
          <Avatar className="h-24 w-24 ring-4 ring-background md:h-32 md:w-32">
            <AvatarImage src={profile.avatar} alt="" className="object-cover" />
            <AvatarFallback className="bg-eclipse-700 text-2xl">{initialsOf(profile.name)}</AvatarFallback>
          </Avatar>
          <div className="flex gap-2 pb-1">
            {isMe ? (
              <Button asChild variant="outline">
                <Link to="/profile/edit">
                  <Pencil /> Edit profile
                </Link>
              </Button>
            ) : (
              <Button
                onClick={() => setFollowing(!following)}
                variant={following ? 'outline' : 'default'}
                aria-pressed={following}
                className="min-w-[110px]"
              >
                {following ? 'Following' : 'Follow'}
              </Button>
            )}
            <Button
              variant="outline"
              size="icon"
              aria-label="Share profile"
              onClick={() => shareLink(`/profile/${profile.id}`, `${profile.name} on Eclipsers`)}
            >
              <Share2 />
            </Button>
          </div>
        </div>

        <div className="mt-4">
          <h1 className="text-2xl font-bold md:text-3xl">{profile.name}</h1>
          <p className="text-muted-foreground">@{profile.username}</p>
        </div>

        {profile.bio ? (
          <p className="mt-3 max-w-2xl leading-relaxed text-foreground/90">{profile.bio}</p>
        ) : (
          isMe && (
            <p className="mt-3 text-sm text-muted-foreground">
              Add a bio so other chasers know who you are.{' '}
              <Link to="/profile/edit" className="font-semibold text-primary hover:underline">
                Edit profile
              </Link>
            </p>
          )
        )}

        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-muted-foreground">
          {profile.location && (
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-corona" /> {profile.location}
            </span>
          )}
          {profile.website && (
            <a
              href={websiteHref(profile.website)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-primary hover:underline"
            >
              <LinkIcon className="h-4 w-4" /> {websiteLabel(profile.website)}
            </a>
          )}
          {profile.joined && (
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" /> Joined{' '}
              {profile.joined.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </span>
          )}
        </div>

        <div className="mt-4 flex gap-6">
          <Stat value={userPosts.length} label="posts" />
          <Stat value={profile.followers + (following ? 1 : 0)} label="followers" />
          <Stat value={profile.following} label="following" />
        </div>
      </section>

      {/* Content */}
      <Tabs defaultValue="posts" className="mt-8">
        <TabsList className="w-full justify-start px-2 md:px-6">
          <TabsTrigger value="posts">
            <Camera className="h-4 w-4" /> Posts
          </TabsTrigger>
          <TabsTrigger value="places">
            <MapPin className="h-4 w-4" /> Places
          </TabsTrigger>
        </TabsList>

        <TabsContent value="posts">
          {userPosts.length === 0 ? (
            <div className="glass flex flex-col items-center px-6 py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Camera className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-semibold">No sightings yet</h2>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                {isMe
                  ? 'When you share eclipse photos, they will show up here.'
                  : `${profile.name} hasn't shared any sightings yet.`}
              </p>
              {isMe && (
                <Button asChild variant="outline" className="mt-5">
                  <Link to="/calendar">See upcoming eclipses</Link>
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-1.5 md:gap-3">
              {userPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/post/${post.id}`}
                  className="group relative aspect-square overflow-hidden rounded-lg md:rounded-2xl"
                >
                  <img
                    src={post.image}
                    alt={post.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center gap-5 bg-background/60 text-sm font-semibold opacity-0 backdrop-blur-[2px] transition-opacity duration-200 group-hover:opacity-100">
                    <span className="flex items-center gap-1.5">
                      <Heart className="h-4 w-4 fill-current" /> {compactNumber(post.likes)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MessageCircle className="h-4 w-4 fill-current" /> {post.comments}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="places">
          {places.length === 0 ? (
            <p className="glass py-12 text-center text-sm text-muted-foreground">No places yet.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {places.map((place) => (
                <Link
                  key={place}
                  to="/map"
                  className="glass glass-hover flex items-center gap-2 rounded-full px-4 py-2 text-sm"
                >
                  <MapPin className="h-4 w-4 text-corona" /> {place}
                </Link>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

/** Remount per profile so follow state resets when navigating between profiles. */
const ProfilePage: React.FC = () => {
  const { id } = useParams();
  return <Profile key={id ?? 'me'} />;
};

export default ProfilePage;
