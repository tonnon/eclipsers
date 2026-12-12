import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import Countdown from '@/components/common/Countdown';
import EclipseOrb from '@/components/common/EclipseOrb';
import { formatEclipseDate, upcomingEclipses } from '@/data';
import { cn } from '@/lib/utils';

const NextEclipseCard: React.FC<{ className?: string }> = ({ className }) => {
  const next = upcomingEclipses()[0];
  if (!next) return null;

  return (
    <section className={cn('glass relative overflow-hidden p-5', className)} aria-labelledby="next-eclipse">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-corona/20 blur-3xl" />
      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="eyebrow">Next eclipse</p>
          <h2 id="next-eclipse" className="mt-1.5 text-lg font-semibold leading-tight">
            {next.title}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {formatEclipseDate(next.date, { month: 'long', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
        <EclipseOrb className="mr-2 mt-2 w-12 shrink-0 [--orb-blur:7px]" />
      </div>

      <Countdown target={next.date} className="relative mt-5" />

      <p className="relative mt-4 flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-corona" />
        {next.visibility.join(' · ')}
      </p>

      <Link
        to="/calendar"
        className="relative mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-eclipse-200"
      >
        Full calendar <ArrowUpRight className="h-4 w-4" />
      </Link>
    </section>
  );
};

export default NextEclipseCard;
