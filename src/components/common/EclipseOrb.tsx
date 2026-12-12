import React from 'react';
import { cn } from '@/lib/utils';

/** Animated eclipse: dark moon with a slowly rotating corona. Purely decorative. */
const EclipseOrb: React.FC<{ className?: string }> = ({ className }) => (
  <div className={cn('eclipse-orb', className)} aria-hidden="true" />
);

export default EclipseOrb;
