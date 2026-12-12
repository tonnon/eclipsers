import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, MoreHorizontal, Pencil, User } from 'lucide-react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { initialsOf, notifyProfileUpdated, useCurrentUser } from '@/hooks/useCurrentUser';
import { cn } from '@/lib/utils';

/** Account button at the bottom of the sidebar. `compact` shows only the avatar. */
const UserMenu: React.FC<{ compact?: boolean }> = ({ compact }) => {
  const user = useCurrentUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('mockUser');
    notifyProfileUpdated();
    toast.success('Logged out');
    navigate('/');
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          'group flex w-full items-center gap-3 rounded-2xl p-2 text-left transition-colors hover:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          compact && 'justify-center'
        )}
        aria-label="Account menu"
      >
        <Avatar className="h-10 w-10 ring-2 ring-white/10">
          <AvatarImage src={user.avatar} alt="" className="object-cover" />
          <AvatarFallback className="bg-eclipse-700 text-xs">{initialsOf(user.name)}</AvatarFallback>
        </Avatar>
        {!compact && (
          <>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{user.name}</p>
              <p className="truncate text-xs text-muted-foreground">@{user.username}</p>
            </div>
            <MoreHorizontal className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="top"
        align="start"
        className="w-60 rounded-2xl border-white/[0.08] bg-popover/95 p-1.5 backdrop-blur-xl"
      >
        <DropdownMenuLabel className="px-2.5 py-2">
          <p className="text-sm font-semibold">{user.name}</p>
          <p className="text-xs font-normal text-muted-foreground">
            {user.isGuest ? 'Browsing as guest' : `@${user.username}`}
          </p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-white/[0.06]" />
        <DropdownMenuItem asChild className="cursor-pointer rounded-xl px-2.5 py-2">
          <Link to="/profile">
            <User className="mr-2 h-4 w-4" /> View profile
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="cursor-pointer rounded-xl px-2.5 py-2">
          <Link to="/profile/edit">
            <Pencil className="mr-2 h-4 w-4" /> Edit profile
          </Link>
        </DropdownMenuItem>
        {!user.isGuest && (
          <>
            <DropdownMenuSeparator className="bg-white/[0.06]" />
            <DropdownMenuItem onClick={handleLogout} className="cursor-pointer rounded-xl px-2.5 py-2">
              <LogOut className="mr-2 h-4 w-4" /> Log out
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
