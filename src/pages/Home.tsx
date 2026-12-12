import React, { useEffect, useRef, useState } from 'react';
import PostCard from '@/components/post/PostCard';
import Composer from '@/components/home/Composer';
import NextEclipseCard from '@/components/home/NextEclipseCard';
import TrendingTags from '@/components/home/TrendingTags';
import WhoToFollow from '@/components/home/WhoToFollow';
import { Skeleton } from '@/components/ui/skeleton';
import { posts } from '@/data';

const PAGE_SIZE = 3;

const PostSkeleton = () => (
  <div className="glass space-y-3 p-4">
    <div className="flex items-center gap-3">
      <Skeleton className="h-10 w-10 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="h-3 w-1/4" />
      </div>
    </div>
    <Skeleton className="aspect-[4/3] w-full rounded-xl" />
    <Skeleton className="h-3 w-3/4" />
  </div>
);

const Home: React.FC = () => {
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const hasMore = visible < posts.length;

  // Infinite scroll: reveal the next page when the sentinel comes into view.
  useEffect(() => {
    if (!hasMore || loading || !sentinel.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setLoading(true);
        window.setTimeout(() => {
          setVisible((v) => Math.min(v + PAGE_SIZE, posts.length));
          setLoading(false);
        }, 600);
      },
      { rootMargin: '400px' }
    );
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, [hasMore, loading]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="mx-auto w-full max-w-[600px] space-y-5">
        <header className="hidden items-end justify-between md:flex">
          <div>
            <p className="eyebrow">Your feed</p>
            <h1 className="mt-1 text-3xl font-bold">Latest sightings</h1>
          </div>
        </header>

        <Composer />

        {/* On small screens the right rail is hidden, so surface the countdown here. */}
        <NextEclipseCard className="lg:hidden" />

        {posts.slice(0, visible).map((post, i) => (
          <PostCard key={post.id} post={post} index={i} />
        ))}

        {loading && <PostSkeleton />}
        <div ref={sentinel} aria-hidden="true" />

        {!hasMore && (
          <p className="py-6 text-center text-sm text-muted-foreground">
            You're all caught up. Clear skies! ✦
          </p>
        )}
      </div>

      <aside className="hidden lg:block">
        <div className="sticky top-8 space-y-5">
          <NextEclipseCard />
          <WhoToFollow />
          <TrendingTags />
          <p className="px-2 text-xs text-muted-foreground/70">
            Eclipse times are approximate (UTC). Always use certified solar filters.
          </p>
        </div>
      </aside>
    </div>
  );
};

export default Home;
