import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PRIMARY_NAV_ITEMS, ROUTES } from '@/config/navigation';
import { cn } from '@/utils/cn';

/**
 * Primary application shell with accessible skip link, mobile-first navigation,
 * and consistent forest-green + warm-cream framing.
 */
export function MainLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-forest-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream-50"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-border/80 bg-cream-100/90 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link
            to={ROUTES.HOME}
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => setMobileMenuOpen(false)}
          >
            <BrandLogo showTagline />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {PRIMARY_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === ROUTES.HOME}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-forest-700 text-cream-50'
                      : 'text-forest-800 hover:bg-cream-200'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Badge variant="coral">Phase 0 &middot; Foundation</Badge>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {mobileMenuOpen ? (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-t border-border bg-cream-50 px-5 py-4 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === ROUTES.HOME}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-forest-700 text-cream-50'
                        : 'text-forest-800 hover:bg-cream-200'
                    )
                  }
                >
                  <div>{item.label}</div>
                  {item.description ? (
                    <div
                      className={cn(
                        'mt-0.5 text-xs',
                        'opacity-80'
                      )}
                    >
                      {item.description}
                    </div>
                  ) : null}
                </NavLink>
              ))}
              <div className="pt-2">
                <Badge variant="coral">Phase 0 &middot; Foundation</Badge>
              </div>
            </div>
          </nav>
        ) : null}
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-cream-200/60">
        <div className="container flex flex-col items-start justify-between gap-3 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p className="font-medium text-forest-800">
            PashuRaksha &mdash; Compassionate rescue, clinical welfare, and verified adoption.
          </p>
          <p>Phase 0 Frontend Architecture &middot; React + TypeScript + Supabase + Leaflet</p>
        </div>
      </footer>
    </div>
  );
}
