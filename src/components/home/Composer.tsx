import React from 'react';
import { ImagePlus, MapPin, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { initialsOf, useCurrentUser } from '@/hooks/useCurrentUser';

const comingSoon = () => toast.info('Sharing sightings is coming soon.');

/** Entry point for creating a post. Posting isn't wired up yet, so it says so. */
const Composer: React.FC = () => {
  const user = useCurrentUser();
  return (
    <div className="glass flex items-center gap-3 p-3 pl-4">
      <Avatar className="h-10 w-10 ring-2 ring-white/10">
        <AvatarImage src={user.avatar} alt="" className="object-cover" />
        <AvatarFallback className="bg-eclipse-700 text-xs">{initialsOf(user.name)}</AvatarFallback>
      </Avatar>
      <button
        type="button"
        onClick={comingSoon}
        className="h-11 flex-1 rounded-full border border-white/[0.07] bg-white/[0.03] px-4 text-left text-sm text-muted-foreground transition-colors hover:border-white/[0.14] hover:bg-white/[0.05]"
      >
        Share your latest sighting…
      </button>
      <div className="hidden items-center sm:flex">
        {[
          { icon: ImagePlus, label: 'Add photo' },
          { icon: MapPin, label: 'Add location' },
          { icon: Sparkles, label: 'Tag an eclipse' },
        ].map(({ icon: Icon, label }) => (
          <button
            key={label}
            type="button"
            onClick={comingSoon}
            aria-label={label}
            title={label}
            className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-primary"
          >
            <Icon className="h-5 w-5" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default Composer;
