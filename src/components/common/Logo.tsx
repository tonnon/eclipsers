import React, { useId } from 'react';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
}

/** Eclipse mark: a dark moon with a warm corona ring. */
const Logo: React.FC<LogoProps> = ({ className = 'h-8 w-8' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={cn('shrink-0', className)} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="55%" stopColor="#FF8A57" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#8572F0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFD2B8" />
          <stop offset="55%" stopColor="#FF8A57" />
          <stop offset="100%" stopColor="#8572F0" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="16" fill={`url(#${id}-glow)`} />
      <circle cx="16" cy="16" r="10.5" fill="none" stroke={`url(#${id}-ring)`} strokeWidth="1.6" />
      <circle cx="17.2" cy="15" r="9.6" fill="#08070D" />
      <circle cx="24.5" cy="8.5" r="1.1" fill="#FFE7DA" />
    </svg>
  );
};

export default Logo;
