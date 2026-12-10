import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { ChevronDown, LogIn, Menu, ShieldAlert, X } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { Button } from '@/components/ui/button';
import {
  PORTAL_SHORTCUTS,
  PRIMARY_NAV_ITEMS,
  ROUTES,
} from '@/config/navigation';
import { cn } from '@/utils/cn';

/**
 * Primary public application shell with responsive desktop/mobile navigation,
 * portal shortcuts, and accessible landmarks.
 */
export function MainLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portalsOpen, setPortalsOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-forest-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream-50"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-border/80 bg-cream-100/95 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between gap-3">
          <Link
            to={ROUTES.HOME}
            className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            onClick={() => {
              setMobileMenuOpen(false);
              setPortalsOpen(false);
            }}
          >
            <BrandLogo showTagline />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 lg:flex"
          >
            {PRIMARY_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === ROUTES.HOME}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-forest-700 text-cream-50'
                      : 'text-forest-800 hover:bg-cream-200'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="relative ml-1">
              <button
                type="button"
                aria-expanded={portalsOpen}
                aria-haspopup="true"
                onClick={() => setPortalsOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-forest-800 transition-colors hover:bg-cream-200"
              >
                Portals
                <ChevronDown
                  className={cn(
                    'h-4 w-4 transition-transform',
                    portalsOpen && 'rotate-180'
                  )}
                  aria-hidden="true"
                />
              </button>
              {portalsOpen ? (
                <div
                  className="absolute right-0 mt-2 w-64 rounded-xl border border-border bg-card p-2 shadow-soft"
                  onMouseLeave={() => setPortalsOpen(false)}
                >
                  <p className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Role Portals (Phase 1 UI)
                  </p>
                  {PORTAL_SHORTCUTS.map((portal) => (
                    <Link
                      key={portal.to}
                      to={portal.to}
                      onClick={() => setPortalsOpen(false)}
                      className="block rounded-lg px-2.5 py-2 text-sm transition-colors hover:bg-cream-100"
                    >
                      <div className="font-semibold text-forest-900">
                        {portal.label}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {portal.description}
                      </div>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Button asChild variant="outline" size="sm">
              <Link to={ROUTES.AUTH}>
                <LogIn className="h-4 w-4" />
                Login / Register
              </Link>
            </Button>
            <Button asChild variant="coral" size="sm">
              <Link to={ROUTES.REPORT}>
                <ShieldAlert className="h-4 w-4" />
                Report Rescue
              </Link>
            </Button>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="lg:hidden"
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
            className="border-t border-border bg-cream-50 px-5 py-4 lg:hidden"
          >
            <div className="flex flex-col gap-1.5">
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
                  {item.label}
                </NavLink>
              ))}

              <NavLink
                to={ROUTES.AUTH}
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
                Login / Register
              </NavLink>

              <div className="mt-2 border-t border-border pt-3">
                <p className="px-2 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Role Portals (Phase 1 Preview)
                </p>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {PORTAL_SHORTCUTS.map((portal) => (
                    <Link
                      key={portal.to}
                      to={portal.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold text-forest-800 hover:bg-cream-100"
                    >
                      {portal.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>
        ) : null}
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-cream-200/70">
        <div className="container grid gap-8 py-10 md:grid-cols-4">
          <div className="space-y-3">
            <BrandLogo />
            <p className="text-xs font-semibold text-forest-800">
              Every Life Deserves a Second Chance.
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Launching in Bengaluru, India with open civic mapping and verified
              shelter coordination. Designed to scale across India.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-forest-900">
              Platform
            </h2>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="hover:text-forest-800 hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to={ROUTES.AUTH} className="hover:text-forest-800 hover:underline">
                  Login / Register
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-forest-900">
              Role Portals
            </h2>
            <ul className="space-y-1.5 text-xs text-muted-foreground">
              {PORTAL_SHORTCUTS.map((portal) => (
                <li key={portal.to}>
                  <Link to={portal.to} className="hover:text-forest-800 hover:underline">
                    {portal.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-forest-900">
              Bengaluru Hub &amp; Contact
            </h2>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Civic Coordination Desk: Indiranagar, Bengaluru 560038, Karnataka
            </p>
            <p className="text-xs text-muted-foreground">
              Email:{' '}
              <a
                href="mailto:hello@pashuraksha.org"
                className="font-medium text-forest-800 hover:underline"
              >
                hello@pashuraksha.org
              </a>
            </p>
            <p className="text-xs text-muted-foreground">
              Source:{' '}
              <a
                href="https://github.com/rzoshan46-del/PashuRaksha-Animal-Rescue-Platform"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-forest-800 hover:underline"
              >
                GitHub Repository
              </a>
            </p>
          </div>
        </div>
        <div className="border-t border-border/70 bg-cream-200/90 py-4">
          <div className="container flex flex-col items-start justify-between gap-2 text-[11px] text-muted-foreground sm:flex-row sm:items-center">
            <span>PashuRaksha &middot; Phase 1 UI/UX Frontend Build</span>
            <span>OpenStreetMap + Leaflet &middot; Supabase integration in Phase 2</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
