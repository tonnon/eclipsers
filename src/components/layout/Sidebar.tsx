import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import Logo from '@/components/common/Logo';
import { cn } from '@/lib/utils';
import { navItems } from './navItems';
import UserMenu from './UserMenu';

/**
 * Desktop / tablet navigation. Icon-only rail from md, full labels from xl.
 */
const Sidebar: React.FC = () => (
  <aside className="sticky top-0 hidden h-screen w-[84px] shrink-0 flex-col border-r border-white/[0.06] px-3 py-6 md:flex xl:w-64 xl:px-4">
    <Link
      to="/"
      className="mb-8 flex items-center gap-3 rounded-2xl px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring max-xl:justify-center"
    >
      <Logo className="h-9 w-9" />
      <span className="hidden font-display text-xl font-bold tracking-tight xl:inline">Eclipsers</span>
    </Link>

    <nav className="flex flex-1 flex-col gap-1" aria-label="Main">
      {navItems.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          title={label}
          className={({ isActive }) =>
            cn(
              'group relative flex items-center gap-4 rounded-2xl px-3 py-3 text-[15px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring max-xl:justify-center',
              isActive
                ? 'bg-white/[0.07] text-foreground'
                : 'text-muted-foreground hover:bg-white/[0.04] hover:text-foreground'
            )
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-primary shadow-[0_0_12px_hsl(var(--primary))]" />
              )}
              <Icon
                className={cn('h-[22px] w-[22px] transition-transform group-hover:scale-105', isActive && 'text-primary')}
                strokeWidth={isActive ? 2.25 : 1.9}
              />
              <span className="hidden xl:inline">{label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>

    <div className="hidden xl:block">
      <UserMenu />
    </div>
    <div className="xl:hidden">
      <UserMenu compact />
    </div>
  </aside>
);

export default Sidebar;
