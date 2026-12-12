import React, { useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { format } from 'date-fns';
import { ArrowLeft, Bookmark, Heart, MapPin, MessageCircle, Send } from 'lucide-react';
import CommentSection from '@/components/post/CommentSection';
import RichText from '@/components/common/RichText';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { posts } from '@/data';
import { compactNumber, shareLink } from '@/lib/share';
import { cn } from '@/lib/utils';

const iconButton =
  'flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

const Post: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === id);
  const [liked, setLiked] = useState(post?.liked ?? false);
  const [likeCount, setLikeCount] = useState(post?.likes ?? 0);
  const [saved, setSaved] = useState(false);
  const commentInput = useRef<HTMLInputElement>(null);

  if (!post) {
    return (
      <div className="mx-auto max-w-md py-24 text-center">
        <h1 className="text-2xl font-bold">Post not found</h1>
        <p className="mt-2 text-muted-foreground">It may have been removed, or the link is wrong.</p>
        <Button asChild className="mt-6">
          <Link to="/">Back to feed</Link>
        </Button>
      </div>
    );
  }

  const toggleLike = () => {
    setLikeCount((c) => (liked ? c - 1 : c + 1));
    setLiked(!liked);
  };

  const profileHref = `/profile/${post.author.id}`;

  return (
    <div className="mx-auto max-w-6xl">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="-ml-2 mb-4">
        <ArrowLeft /> Back
      </Button>

      <article className="glass grid grid-cols-1 animate-fade-up overflow-hidden md:h-[min(82vh,760px)] md:grid-cols-[minmax(0,1.35fr)_minmax(340px,1fr)]">
        <div className="flex items-center justify-center bg-black/60">
          <img src={post.image} alt={post.caption} className="max-h-[70vh] w-full object-contain md:h-full md:max-h-none" />
        </div>

        <div className="flex min-h-[420px] flex-col border-white/[0.06] md:min-h-0 md:border-l">
          <header className="flex items-center gap-3 border-b border-white/[0.06] p-4">
            <Link to={profileHref}>
              <Avatar className="h-10 w-10 ring-2 ring-white/10">
                <AvatarImage src={post.author.avatar} alt="" />
                <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </Link>
            <div className="min-w-0 flex-1">
              <Link to={profileHref} className="block truncate text-sm font-semibold hover:underline">
                {post.author.name}
              </Link>
              {post.location && (
                <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3 text-corona" /> {post.location.name}
                </p>
              )}
            </div>
            <Button asChild size="sm" variant="secondary" className="h-8 text-xs">
              <Link to={profileHref}>View profile</Link>
            </Button>
          </header>

          <CommentSection
            postId={post.id}
            inputRef={commentInput}
            intro={
              <div className="flex gap-3 border-b border-white/[0.06] pb-5">
                <Avatar className="h-9 w-9 ring-1 ring-white/10">
                  <AvatarImage src={post.author.avatar} alt="" />
                  <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0 text-sm leading-relaxed">
                  <span className="mr-1.5 font-semibold">{post.author.name}</span>
                  <RichText text={post.caption} />
                  <p className="mt-1 text-xs text-muted-foreground">{format(post.createdAt, 'MMMM d, yyyy')}</p>
                </div>
              </div>
            }
            actions={
              <div className="border-t border-white/[0.06] px-3 py-2">
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={toggleLike}
                    aria-pressed={liked}
                    aria-label={liked ? 'Unlike' : 'Like'}
                    className={cn(iconButton, liked && 'text-corona hover:text-corona')}
                  >
                    <Heart className={cn('h-[22px] w-[22px] transition-transform', liked && 'scale-110 fill-current')} />
                  </button>
                  <button type="button" onClick={() => commentInput.current?.focus()} aria-label="Comment" className={iconButton}>
                    <MessageCircle className="h-[22px] w-[22px]" />
                  </button>
                  <button type="button" onClick={() => shareLink(`/post/${post.id}`, post.caption)} aria-label="Share" className={iconButton}>
                    <Send className="h-[22px] w-[22px]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSaved(!saved)}
                    aria-pressed={saved}
                    aria-label={saved ? 'Remove from saved' : 'Save'}
                    className={cn(iconButton, 'ml-auto', saved && 'text-primary hover:text-primary')}
                  >
                    <Bookmark className={cn('h-[22px] w-[22px]', saved && 'fill-current')} />
                  </button>
                </div>
                <p className="px-2 pb-1 text-sm font-semibold tabular-nums">{compactNumber(likeCount)} likes</p>
              </div>
            }
          />
        </div>
      </article>
    </div>
  );
};

/** Remount per post so local state (likes, saved) resets when navigating between posts. */
const PostPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return <Post key={id} />;
};

export default PostPage;
