import React, { useMemo } from 'react';

const STAR_COUNT = 110;

/** Fixed deep-space backdrop: soft aurora glows plus a field of twinkling stars. */
const StarryBackground: React.FC = () => {
  const stars = useMemo(
    () =>
      Array.from({ length: STAR_COUNT }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() < 0.85 ? 1 : 2,
        opacity: Math.random() * 0.6 + 0.2,
        duration: Math.random() * 5 + 3,
        delay: Math.random() * 6,
      })),
    []
  );

  return (
    <div className="space-backdrop" aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.id}
          className="star"
          style={
            {
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
              '--o': star.opacity,
              '--d': `${star.duration}s`,
              '--delay': `${star.delay}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};

export default StarryBackground;
