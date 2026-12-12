import React from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import { SightingLocation } from '@/types/map';
import { cn } from '@/lib/utils';

interface SightingsListProps {
  sightings: SightingLocation[];
  activeId?: number | null;
  onSelect?: (sighting: SightingLocation) => void;
}

const SightingsList: React.FC<SightingsListProps> = ({ sightings, activeId, onSelect }) => (
  <ul className="space-y-2">
    {sightings.map((s) => {
      const active = s.id === activeId;
      return (
        <li key={s.id}>
          <button
            type="button"
            onClick={() => onSelect?.(s)}
            aria-current={active || undefined}
            className={cn(
              'group flex w-full gap-3 rounded-2xl border p-2 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              active
                ? 'border-primary/40 bg-primary/10'
                : 'border-transparent hover:border-white/[0.08] hover:bg-white/[0.04]'
            )}
          >
            <img
              src={s.image}
              alt=""
              loading="lazy"
              className="h-[72px] w-[72px] shrink-0 rounded-xl object-cover"
            />
            <div className="min-w-0 flex-1 py-1 pr-1">
              <p className="truncate text-sm font-semibold">{s.title}</p>
              <p className="mt-1 flex items-center gap-1 truncate text-xs text-muted-foreground">
                <MapPin className="h-3 w-3 shrink-0 text-corona" /> {s.location}
              </p>
              <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-muted-foreground">
                <CalendarDays className="h-3 w-3 shrink-0" /> {s.date}
              </p>
              <div className="mt-2 flex items-center gap-1.5">
                <img src={s.author.avatar} alt="" className="h-4 w-4 rounded-full" />
                <span className="truncate text-[11px] text-muted-foreground">{s.author.name}</span>
              </div>
            </div>
          </button>
        </li>
      );
    })}
  </ul>
);

export default SightingsList;
