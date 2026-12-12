import React, { useMemo, useState } from 'react';
import { isSameDay } from 'date-fns';
import { CalendarPlus, Clock, Globe2, Moon, Share2, Sun } from 'lucide-react';
import Countdown from '@/components/common/Countdown';
import EclipseOrb from '@/components/common/EclipseOrb';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { eclipseDay, eclipseEvents, formatEclipseDate, pastEclipses, upcomingEclipses, type EclipseEvent } from '@/data';
import { downloadIcs } from '@/lib/ics';
import { shareLink } from '@/lib/share';
import { cn } from '@/lib/utils';

const SOLAR_TIPS = [
  'Never look at the Sun without certified ISO 12312-2 eclipse glasses.',
  'Put a proper solar filter on the front of every lens and telescope.',
  'Remove the filter only during totality — and put it back right after.',
  'Use a sturdy tripod and bracket your exposures for the corona.',
  'Leave a minute to just watch with your own eyes.',
];

const LUNAR_TIPS = [
  'Lunar eclipses are completely safe to watch with the naked eye.',
  'A telephoto lens or small telescope reveals the copper colour best.',
  'Use a tripod — exposures get long as the Moon darkens.',
  'Try a time-lapse to capture the whole shadow passing.',
  'Find a dark spot away from city lights for the deepest colour.',
];

const fullDate = (d: Date) =>
  `${formatEclipseDate(d, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} (UTC)`;

const TypeBadge: React.FC<{ event: EclipseEvent }> = ({ event }) => (
  <Badge
    variant="outline"
    className={cn(
      'capitalize',
      event.type === 'solar' ? 'border-corona/30 bg-corona/10 text-corona' : 'border-primary/30 bg-primary/10 text-eclipse-200'
    )}
  >
    {event.type === 'solar' ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
    {event.kind} {event.type}
  </Badge>
);

const CalendarPage: React.FC = () => {
  const upcoming = useMemo(() => upcomingEclipses(), []);
  const past = useMemo(() => pastEclipses(), []);
  const next = upcoming[0];

  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const [selected, setSelected] = useState<EclipseEvent>(next ?? past[0]);
  const [month, setMonth] = useState<Date>(eclipseDay(selected));
  const [day, setDay] = useState<Date | undefined>(eclipseDay(selected));
  const [noEventOn, setNoEventOn] = useState<Date | null>(null);

  const list = tab === 'upcoming' ? upcoming : past;
  const isPast = (e: EclipseEvent) => past.includes(e);

  const select = (event: EclipseEvent) => {
    setSelected(event);
    setDay(eclipseDay(event));
    setMonth(eclipseDay(event));
    setNoEventOn(null);
    setTab(isPast(event) ? 'past' : 'upcoming');
  };

  const onDayPick = (date: Date | undefined) => {
    setDay(date);
    if (!date) return;
    const match = eclipseEvents.find((e) => isSameDay(eclipseDay(e), date));
    if (match) select(match);
    else setNoEventOn(date);
  };

  const tips = selected.type === 'solar' ? SOLAR_TIPS : LUNAR_TIPS;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <p className="eyebrow">Eclipse calendar</p>
        <h1 className="mt-1 text-3xl font-bold">Plan your next chase</h1>
      </header>

      {/* Hero: next eclipse */}
      {next && (
        <section className="glass relative animate-fade-up overflow-hidden p-6 md:p-8">
          <img src={next.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
          <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="eyebrow text-corona">Next up</span>
                <TypeBadge event={next} />
              </div>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">{next.title}</h2>
              <p className="mt-2 text-muted-foreground">{fullDate(next.date)}</p>
              <Countdown target={next.date} size="lg" className="mt-6 max-w-md" />
              <div className="mt-6 flex flex-wrap gap-2">
                <Button onClick={() => downloadIcs(next)}>
                  <CalendarPlus /> Add to calendar
                </Button>
                <Button variant="outline" onClick={() => select(next)}>
                  Details
                </Button>
              </div>
            </div>
            <EclipseOrb className="mx-auto hidden w-40 md:block lg:w-48" />
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
        {/* Month view */}
        <section className="glass h-fit p-4" aria-label="Month view">
          <Calendar
            mode="single"
            selected={day}
            onSelect={onDayPick}
            month={month}
            onMonthChange={setMonth}
            className="mx-auto w-fit p-1"
            modifiers={{
              solar: eclipseEvents.filter((e) => e.type === 'solar').map(eclipseDay),
              lunar: eclipseEvents.filter((e) => e.type === 'lunar').map(eclipseDay),
            }}
            modifiersClassNames={{
              solar: 'after:absolute after:bottom-1.5 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-corona',
              lunar: 'after:absolute after:bottom-1.5 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-primary',
            }}
          />
          <div className="mt-3 flex items-center justify-center gap-4 border-t border-white/[0.06] pt-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-corona" /> Solar</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" /> Lunar</span>
          </div>
          {noEventOn && (
            <p className="mt-3 rounded-xl bg-white/[0.04] px-3 py-2 text-center text-xs text-muted-foreground">
              No eclipse on {noEventOn.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}.
            </p>
          )}
        </section>

        {/* Timeline */}
        <section className="glass p-4 md:p-5" aria-label="Eclipse list">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">{tab === 'upcoming' ? 'Upcoming' : 'Past'} eclipses</h2>
            <div className="segmented" role="group" aria-label="Filter">
              <button type="button" aria-pressed={tab === 'upcoming'} onClick={() => setTab('upcoming')}>
                Upcoming
              </button>
              <button type="button" aria-pressed={tab === 'past'} onClick={() => setTab('past')}>
                Past
              </button>
            </div>
          </div>

          {list.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">Nothing here yet.</p>
          ) : (
            <ol className="space-y-2">
              {list.map((event) => {
                const active = event.id === selected.id;
                return (
                  <li key={event.id}>
                    <button
                      type="button"
                      onClick={() => select(event)}
                      aria-current={active || undefined}
                      className={cn(
                        'flex w-full items-center gap-4 rounded-2xl border p-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        active ? 'border-primary/40 bg-primary/10' : 'border-transparent hover:bg-white/[0.04]'
                      )}
                    >
                      <div className="flex w-14 shrink-0 flex-col items-center rounded-xl border border-white/[0.07] bg-white/[0.03] py-2">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                          {formatEclipseDate(event.date, { month: 'short' })}
                        </span>
                        <span className="font-display text-xl font-semibold leading-none">{event.date.getUTCDate()}</span>
                        <span className="mt-0.5 text-[10px] text-muted-foreground">{event.date.getUTCFullYear()}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{event.title}</p>
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">{event.visibility.join(' · ')}</p>
                      </div>
                      <TypeBadge event={event} />
                    </button>
                  </li>
                );
              })}
            </ol>
          )}
        </section>
      </div>

      {/* Selected event */}
      <section key={selected.id} className="glass grid grid-cols-1 animate-fade-up overflow-hidden md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]" aria-labelledby="eclipse-detail">
        <div className="relative min-h-[220px]">
          <img src={selected.image} alt={selected.title} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-card/60" />
        </div>
        <div className="p-6 md:p-8">
          <TypeBadge event={selected} />
          <h2 id="eclipse-detail" className="mt-3 text-2xl font-bold">{selected.title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{fullDate(selected.date)}</p>
          <p className="mt-4 leading-relaxed text-foreground/85">{selected.description}</p>

          <dl className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
              <dt className="flex items-center gap-1.5 text-xs text-muted-foreground"><Clock className="h-3.5 w-3.5" /> Max duration</dt>
              <dd className="mt-1 font-semibold">{selected.duration ?? '—'}</dd>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-3">
              <dt className="flex items-center gap-1.5 text-xs text-muted-foreground"><Globe2 className="h-3.5 w-3.5" /> Visible from</dt>
              <dd className="mt-1 text-sm font-semibold">{selected.visibility.join(', ')}</dd>
            </div>
          </dl>

          <h3 className="eyebrow mt-6">Viewing tips</h3>
          <ul className="mt-2 space-y-1.5 text-sm text-foreground/80">
            {tips.map((tip) => (
              <li key={tip} className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-corona" /> {tip}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {!isPast(selected) && (
              <Button onClick={() => downloadIcs(selected)}>
                <CalendarPlus /> Add to calendar
              </Button>
            )}
            <Button variant="outline" onClick={() => shareLink('/calendar', `${selected.title} — ${fullDate(selected.date)}`)}>
              <Share2 /> Share
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CalendarPage;
