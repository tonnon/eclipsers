import React, { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import EclipseOrb from '@/components/common/EclipseOrb';
import StarryBackground from '@/components/common/StarryBackground';
import Sidebar from './Sidebar';
import { MobileHeader, MobileTabBar } from './MobileNav';

const AppLayout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);

  return (
    <div className="relative min-h-screen">
      <StarryBackground />
      <div className="mx-auto flex max-w-[1360px]">
        <Sidebar />
        <main className="min-w-0 flex-1 px-4 pb-32 md:px-8 md:pb-12 md:pt-8">
          <MobileHeader />
          <Suspense
            fallback={
              <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Loading">
                <EclipseOrb className="w-12 [--orb-blur:7px]" />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </main>
      </div>
      <MobileTabBar />
    </div>
  );
};

export default AppLayout;
