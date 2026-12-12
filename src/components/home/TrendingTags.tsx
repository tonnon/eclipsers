import React from 'react';
import { trendingTags } from '@/data';

const TrendingTags: React.FC = () => {
  const tags = trendingTags(5);
  return (
    <section className="glass p-5" aria-labelledby="trending">
      <h2 id="trending" className="eyebrow mb-3">
        Trending
      </h2>
      <ol className="-mx-2">
        {tags.map(({ tag, count }, i) => (
          <li key={tag} className="flex items-center gap-3 rounded-xl px-2 py-2">
            <span className="w-4 text-xs tabular-nums text-muted-foreground">{i + 1}</span>
            <span className="flex-1 truncate text-sm font-medium">{tag}</span>
            <span className="text-xs text-muted-foreground">
              {count} {count === 1 ? 'post' : 'posts'}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default TrendingTags;
