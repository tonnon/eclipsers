import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from '@/components/common/Logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { initialsOf, useCurrentUser } from '@/hooks/useCurrentUser';
import { cn } from '@/lib/utils';
import { navItems } from './navItems';

export const MobileHeader: React.FC = () => {
  const user = useCurrentUser();
  return (
    <header className="sticky top-0 z-40 -mx-4 mb-4 flex h-14 items-center justify-between border-b border-white/[0.06] bg-background/70 px-4 backdrop-blur-xl md:hidden">
      <Link to="/" className="flex items-center gap-2">
        <Logo className="h-7 w-7" />
        <span className="font-display text-lg font-bold tracking-tight">Eclipsers</span>
      </Link>
      <Link to="/profile" aria-label="Your profile">
        <Avatar className="h-8 w-8 ring-2 ring-white/10">
          <AvatarImage src={user.avatar} alt="" className="object-cover" />
          <AvatarFallback className="bg-eclipse-700 text-[10px]">{initialsOf(user.name)}</AvatarFallback>
        </Avatar>
      </Link>
    </header>
  );
};

export const MobileTabBar: React.FC = () => (
  <nav
    className="fixed inset-x-3 bottom-3 z-50 rounded-3xl border border-white/[0.08] bg-popover/80 px-2 py-1.5 shadow-[0_20px_50px_-12px_rgb(0_0_0/0.8)] backdrop-blur-2xl md:hidden"
    style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    aria-label="Main"
  >
    <ul className="grid grid-cols-4">
      {navItems.map(({ to, label, icon: Icon, end }) => (
        <li key={to}>
          <NavLink
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-1 rounded-2xl py-2 text-[11px] font-medium transition-colors',
                isActive ? 'text-foreground' : 'text-muted-foreground'
              )
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={cn(
                    'flex h-8 w-12 items-center justify-center rounded-full transition-all',
                    isActive && 'bg-primary/15 text-primary'
                  )}
                >
                  <Icon className="h-5 w-5" strokeWidth={isActive ? 2.25 : 1.9} />
                </span>
                {label}
              </>
            )}
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);
