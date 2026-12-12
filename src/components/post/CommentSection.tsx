import React, { useRef, useState } from 'react';
import { formatDistanceToNowStrict } from 'date-fns';
import { Heart, SendHorizontal } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { initialsOf, useCurrentUser } from '@/hooks/useCurrentUser';
import { cn } from '@/lib/utils';

type Author = { id: string; name: string; avatar: string };

interface Reply {
  id: string;
  author: Author;
  content: string;
  createdAt: Date;
  likes: number;
  liked: boolean;
}

interface Comment extends Reply {
  postId: string;
  replies: Reply[];
}

const mockComments: Comment[] = [
  {
    id: '1',
    postId: '1',
    author: { id: '201', name: 'Emma Sky', avatar: 'https://i.pravatar.cc/150?img=49' },
    content: 'This is absolutely stunning! What camera setup did you use?',
    createdAt: new Date('2024-04-09T08:23:00'),
    likes: 12,
    liked: false,
    replies: [],
  },
  {
    id: '2',
    postId: '1',
    author: { id: '202', name: 'John Nova', avatar: 'https://i.pravatar.cc/150?img=12' },
    content: 'The diamond ring effect is my favorite part of solar eclipses. Great capture!',
    createdAt: new Date('2024-04-09T09:45:00'),
    likes: 8,
    liked: true,
    replies: [
      {
        id: 'r1',
        author: { id: '101', name: 'Alex Stargazer', avatar: 'https://i.pravatar.cc/150?img=3' },
        content: 'Thanks! It was the highlight for me too!',
        createdAt: new Date('2024-04-09T10:15:00'),
        likes: 3,
        liked: false,
      },
    ],
  },
  {
    id: '3',
    postId: '1',
    author: { id: '203', name: 'Luna Cosmos', avatar: 'https://i.pravatar.cc/150?img=32' },
    content: 'I missed this one! Thanks for sharing such a clear photo of the event.',
    createdAt: new Date('2024-04-09T11:17:00'),
    likes: 5,
    liked: false,
    replies: [],
  },
  {
    id: '4',
    postId: '2',
    author: { id: '204', name: 'Stella Night', avatar: 'https://i.pravatar.cc/150?img=25' },
    content: 'The Blood Moon is such a spectacular event. Your photo really captures the essence of it!',
    createdAt: new Date('2024-04-03T14:22:00'),
    likes: 19,
    liked: false,
    replies: [],
  },
  {
    id: '5',
    postId: '3',
    author: { id: '205', name: 'Orion Belt', avatar: 'https://i.pravatar.cc/150?img=60' },
    content: 'Those crescent shadows are such an interesting phenomenon. Great photo!',
    createdAt: new Date('2024-03-26T16:45:00'),
    likes: 14,
    liked: false,
    replies: [],
  },
];

interface CommentSectionProps {
  postId: string;
  /** Rendered at the top of the scrollable list (e.g. the post caption). */
  intro?: React.ReactNode;
  /** Rendered between the list and the input (e.g. like/share actions). */
  actions?: React.ReactNode;
  inputRef?: React.RefObject<HTMLInputElement>;
}

const toggleLike = <T extends Reply>(item: T): T => ({
  ...item,
  liked: !item.liked,
  likes: item.liked ? item.likes - 1 : item.likes + 1,
});

const ago = (date: Date) => formatDistanceToNowStrict(date, { addSuffix: false });

const CommentRow: React.FC<{
  item: Reply;
  small?: boolean;
  onLike: () => void;
  onReply?: () => void;
}> = ({ item, small, onLike, onReply }) => (
  <div className="flex gap-3">
    <Avatar className={cn('ring-1 ring-white/10', small ? 'h-7 w-7' : 'h-9 w-9')}>
      <AvatarImage src={item.author.avatar} alt="" className="object-cover" />
      <AvatarFallback className="text-[10px]">{initialsOf(item.author.name)}</AvatarFallback>
    </Avatar>
    <div className="min-w-0 flex-1">
      <p className={cn('leading-snug', small ? 'text-[13px]' : 'text-sm')}>
        <span className="mr-1.5 font-semibold">{item.author.name}</span>
        <span className="text-foreground/85">{item.content}</span>
      </p>
      <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
        <span>{ago(item.createdAt)}</span>
        {item.likes > 0 && <span>{item.likes} {item.likes === 1 ? 'like' : 'likes'}</span>}
        {onReply && (
          <button type="button" onClick={onReply} className="font-semibold hover:text-foreground">
            Reply
          </button>
        )}
      </div>
    </div>
    <button
      type="button"
      onClick={onLike}
      aria-label={item.liked ? 'Unlike comment' : 'Like comment'}
      aria-pressed={item.liked}
      className={cn(
        'mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground',
        item.liked && 'text-corona hover:text-corona'
      )}
    >
      <Heart className={cn('h-3.5 w-3.5', item.liked && 'fill-current')} />
    </button>
  </div>
);

const CommentSection: React.FC<CommentSectionProps> = ({ postId, intro, actions, inputRef }) => {
  const user = useCurrentUser();
  const [comments, setComments] = useState<Comment[]>(() => mockComments.filter((c) => c.postId === postId));
  const [draft, setDraft] = useState('');
  const [replyingTo, setReplyingTo] = useState<Comment | null>(null);
  const localInput = useRef<HTMLInputElement>(null);
  const input = inputRef ?? localInput;

  const me: Author = { id: user.id, name: user.name, avatar: user.avatar };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const content = draft.trim();
    if (!content) return;
    const base = { id: `new-${Date.now()}`, author: me, content, createdAt: new Date(), likes: 0, liked: false };

    if (replyingTo) {
      setComments((prev) =>
        prev.map((c) => (c.id === replyingTo.id ? { ...c, replies: [...c.replies, base] } : c))
      );
    } else {
      setComments((prev) => [...prev, { ...base, postId, replies: [] }]);
    }
    setDraft('');
    setReplyingTo(null);
  };

  const startReply = (comment: Comment) => {
    setReplyingTo(comment);
    input.current?.focus();
  };

  return (
    <>
      <div className="flex-1 space-y-5 overflow-y-auto p-5">
        {intro}
        {comments.length === 0 && (
          <p className="py-8 text-center text-sm text-muted-foreground">No comments yet. Start the conversation.</p>
        )}
        {comments.map((comment) => (
          <div key={comment.id} className="space-y-3">
            <CommentRow
              item={comment}
              onLike={() => setComments((prev) => prev.map((c) => (c.id === comment.id ? toggleLike(c) : c)))}
              onReply={() => startReply(comment)}
            />
            {comment.replies.length > 0 && (
              <div className="ml-12 space-y-3 border-l border-white/[0.07] pl-4">
                {comment.replies.map((reply) => (
                  <CommentRow
                    key={reply.id}
                    item={reply}
                    small
                    onLike={() =>
                      setComments((prev) =>
                        prev.map((c) =>
                          c.id === comment.id
                            ? { ...c, replies: c.replies.map((r) => (r.id === reply.id ? toggleLike(r) : r)) }
                            : c
                        )
                      )
                    }
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {actions}

      <form onSubmit={submit} className="border-t border-white/[0.06] p-3">
        {replyingTo && (
          <div className="mb-2 flex items-center justify-between rounded-lg bg-white/[0.04] px-3 py-1.5 text-xs text-muted-foreground">
            <span>
              Replying to <span className="font-semibold text-foreground">{replyingTo.author.name}</span>
            </span>
            <button type="button" onClick={() => setReplyingTo(null)} className="font-semibold hover:text-foreground">
              Cancel
            </button>
          </div>
        )}
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8 ring-1 ring-white/10">
            <AvatarImage src={user.avatar} alt="" className="object-cover" />
            <AvatarFallback className="text-[10px]">{initialsOf(user.name)}</AvatarFallback>
          </Avatar>
          <input
            ref={input}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={replyingTo ? `Reply to ${replyingTo.author.name}…` : 'Add a comment…'}
            aria-label="Write a comment"
            className="h-10 flex-1 rounded-full border border-white/[0.07] bg-white/[0.03] px-4 text-sm placeholder:text-muted-foreground/70 focus:border-primary/50 focus:outline-none focus:ring-4 focus:ring-primary/10"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            aria-label="Post comment"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all hover:brightness-110 disabled:bg-white/[0.06] disabled:text-muted-foreground"
          >
            <SendHorizontal className="h-4 w-4" />
          </button>
        </div>
      </form>
    </>
  );
};

export default CommentSection;
