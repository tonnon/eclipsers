import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import EclipseOrb from '@/components/common/EclipseOrb';
import { Button } from '@/components/ui/button';

const NotFound: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <EclipseOrb className="w-28" />
      <p className="eyebrow mt-12">Error 404</p>
      <h1 className="mt-2 text-4xl font-bold">Lost in the umbra</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        Nothing orbits at <code className="rounded-md bg-white/[0.06] px-1.5 py-0.5 text-sm text-foreground">{pathname}</code>.
        The page may have moved, or never existed.
      </p>
      <div className="mt-8 flex gap-2">
        <Button asChild>
          <Link to="/">
            <ArrowLeft /> Back to feed
          </Link>
        </Button>
        <Button variant="outline" onClick={() => window.history.back()}>
          Go back
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
