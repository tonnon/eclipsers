import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { users } from '@/data';
import { compactNumber } from '@/lib/share';

const WhoToFollow: React.FC = () => {
  const [following, setFollowing] = useState<Set<string>>(new Set());
  const suggestions = [...users].sort((a, b) => b.followers - a.followers).slice(0, 3);

  const toggle = (id: string) =>
    setFollowing((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section className="glass p-5" aria-labelledby="who-to-follow">
      <h2 id="who-to-follow" className="eyebrow mb-4">
        Eclipse chasers to follow
      </h2>
      <ul className="space-y-4">
        {suggestions.map((user) => {
          const isFollowing = following.has(user.id);
          return (
            <li key={user.id} className="flex items-center gap-3">
              <Link to={`/profile/${user.id}`}>
                <Avatar className="h-10 w-10 ring-2 ring-white/10">
                  <AvatarImage src={user.avatar} alt="" />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </Link>
              <div className="min-w-0 flex-1">
                <Link to={`/profile/${user.id}`} className="block truncate text-sm font-semibold hover:underline">
                  {user.name}
                </Link>
                <p className="truncate text-xs text-muted-foreground">
                  {compactNumber(user.followers)} followers
                </p>
              </div>
              <Button
                size="sm"
                variant={isFollowing ? 'outline' : 'secondary'}
                onClick={() => toggle(user.id)}
                aria-pressed={isFollowing}
                className="h-8 px-3 text-xs"
              >
                {isFollowing ? 'Following' : 'Follow'}
              </Button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default WhoToFollow;
