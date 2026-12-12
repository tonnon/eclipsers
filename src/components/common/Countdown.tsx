import React from 'react';
import { cn } from '@/lib/utils';
import { countdownParts, useNow } from '@/hooks/useNow';

interface CountdownProps {
  target: Date;
  size?: 'sm' | 'lg';
  className?: string;
}

const Countdown: React.FC<CountdownProps> = ({ target, size = 'sm', className }) => {
  const now = useNow(1000);
  const { days, hours, minutes, seconds } = countdownParts(target, now);
  const units = [
    { label: 'days', value: days },
    { label: 'hrs', value: hours },
    { label: 'min', value: minutes },
    { label: 'sec', value: seconds },
  ];

  return (
    <div
      className={cn('grid grid-cols-4', size === 'lg' ? 'gap-3' : 'gap-2', className)}
      aria-label={`${days} days, ${hours} hours and ${minutes} minutes to go`}
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className={cn(
            'rounded-xl border border-white/[0.07] bg-white/[0.03] text-center',
            size === 'lg' ? 'px-2 py-3' : 'px-1 py-2'
          )}
        >
          <div
            className={cn(
              'font-display font-semibold tabular-nums leading-none',
              size === 'lg' ? 'text-3xl md:text-4xl' : 'text-lg'
            )}
          >
            {String(unit.value).padStart(2, '0')}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">{unit.label}</div>
        </div>
      ))}
    </div>
  );
};

export default Countdown;
