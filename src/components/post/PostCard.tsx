import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { Bookmark, Heart, MapPin, MessageCircle, Send } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import RichText from '@/components/common/RichText';
import type { Post } from '@/data';
import { compactNumber, shareLink } from '@/lib/share';
import { cn } from '@/lib/utils';

interface PostCardProps {
  post: Post;
  /** Stagger index for the entrance animation. */
  index?: number;
}

const actionButton =
  'group/action inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const PostCard: React.FC<PostCardProps> = ({ post, index = 0 }) => {
  const [liked, setLiked] = useState(post.liked ?? false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [saved, setSaved] = useState(false);
  const [burst, setBurst] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const clickTimer = useRef<number>();
  const navigate = useNavigate();

  useEffect(() => () => window.clearTimeout(clickTimer.current), []);

  const toggleLike = () => {
    setLikeCount((count) => (liked ? count - 1 : count + 1));
    setLiked(!liked);
  };

  const likeFromImage = () => {
    if (!liked) {
      setLiked(true);
      setLikeCount((count) => count + 1);
    }
    setBurst((n) => n + 1);
  };

  const profileHref = `/profile/${post.author.id}`;
  const postHref = `/post/${post.id}`;

  return (
    <article
      className="glass animate-fade-up overflow-hidden"
      style={{ animationDelay: `${Math.min(index, 4) * 60}ms` }}
    >
      {/* Header */}
      <header className="flex items-center gap-3 px-4 pb-3 pt-4">
        <Link to={profileHref} className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Avatar className="h-10 w-10 ring-2 ring-white/10">
            <AvatarImage src={post.author.avatar} alt="" />
            <AvatarFallback className="bg-eclipse-700">{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-1.5 text-sm">
            <Link to={profileHref} className="truncate font-semibold hover:underline">
              {post.author.name}
            </Link>
            <span className="truncate text-muted-foreground">@{post.author.username}</span>
            <span className="text-muted-foreground" aria-hidden="true">·</span>
            <time dateTime={post.createdAt.toISOString()} className="shrink-0 text-muted-foreground">
              {format(post.createdAt, 'MMM d, yyyy')}
            </time>
          </div>
          {post.location && (
            <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3 text-corona" />
              <span className="truncate">{post.location.name}</span>
            </p>
          )}
        </div>
      </header>

      {/* Image — double-click to like */}
      <div className="relative px-2">
        {/* Single click opens the post; double click likes it (the delay lets a double click cancel navigation). */}
        <div
          role="link"
          tabIndex={0}
          aria-label="Open post"
          onClick={(e) => {
            window.clearTimeout(clickTimer.current);
            if (e.detail <= 1) clickTimer.current = window.setTimeout(() => navigate(postHref), 260);
          }}
          onDoubleClick={() => {
            window.clearTimeout(clickTimer.current);
            likeFromImage();
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') navigate(postHref);
          }}
          className="block cursor-pointer select-none overflow-hidden rounded-xl bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <img
            src={post.image}
            alt={post.caption}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
            draggable={false}
          />
        </div>
        {burst > 0 && (
          <div key={burst} className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <Heart className="animate-heart-pop h-24 w-24 fill-corona text-corona drop-shadow-[0_0_24px_hsl(var(--corona))]" />
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 px-2 pt-2">
        <button
          type="button"
          onClick={toggleLike}
          aria-pressed={liked}
          aria-label={liked ? 'Unlike' : 'Like'}
          className={cn(actionButton, liked && 'text-corona hover:text-corona')}
        >
          <Heart
            className={cn('h-5 w-5 transition-transform duration-200 group-active/action:scale-75', liked && 'scale-110 fill-current')}
          />
          <span className="tabular-nums">{compactNumber(likeCount)}</span>
        </button>
        <Link to={postHref} className={actionButton} aria-label={`${post.comments} comments`}>
          <MessageCircle className="h-5 w-5" />
          <span className="tabular-nums">{compactNumber(post.comments)}</span>
        </Link>
        <button type="button" onClick={() => shareLink(postHref, post.caption)} className={actionButton} aria-label="Share">
          <Send className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => setSaved(!saved)}
          aria-pressed={saved}
          aria-label={saved ? 'Remove from saved' : 'Save'}
          className={cn(actionButton, 'ml-auto', saved && 'text-primary hover:text-primary')}
        >
          <Bookmark className={cn('h-5 w-5', saved && 'fill-current')} />
        </button>
      </div>

      {/* Caption */}
      <div className="px-4 pb-4 pt-1 text-[15px] leading-relaxed">
        <p className={cn('text-foreground/90', !expanded && 'line-clamp-2')}>
          <Link to={profileHref} className="mr-1.5 font-semibold text-foreground hover:underline">
            {post.author.name}
          </Link>
          <RichText text={post.caption} />
        </p>
        {!expanded && post.caption.length > 110 && (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="mt-0.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            more
          </button>
        )}
        {post.comments > 0 && (
          <Link to={postHref} className="mt-2 block text-sm text-muted-foreground transition-colors hover:text-foreground">
            View all {post.comments} comments
          </Link>
        )}
      </div>
    </article>
  );
};

export default PostCard;
