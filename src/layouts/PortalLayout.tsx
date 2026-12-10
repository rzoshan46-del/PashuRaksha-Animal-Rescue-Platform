import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { DemoNoticeBanner } from '@/components/shared/DemoNoticeBanner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PORTAL_SHORTCUTS, ROUTES, type NavItem } from '@/config/navigation';
import { cn } from '@/utils/cn';

interface PortalLayoutProps {
  portalName: string;
  portalRoleLabel: string;
  navItems: NavItem[];
}

/**
 * Shared responsive shell for Citizen, Volunteer, NGO/Shelter, and Admin portals.
 */
export function PortalLayout({
  portalName,
  portalRoleLabel,
  navItems,
}: PortalLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#portal-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-forest-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream-50"
      >
        Skip to portal content
      </a>

      <header className="sticky top-0 z-40 border-b border-border bg-cream-100/95 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-expanded={sidebarOpen}
              aria-label={sidebarOpen ? 'Close portal menu' : 'Open portal menu'}
              onClick={() => setSidebarOpen((prev) => !prev)}
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <Link to={ROUTES.HOME} className="rounded-lg">
              <BrandLogo />
            </Link>
            <Badge variant="success" className="hidden sm:inline-flex">
              {portalRoleLabel}
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1 md:flex">
              {PORTAL_SHORTCUTS.map((portal) => (
                <NavLink
                  key={portal.to}
                  to={portal.to}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                      isActive
                        ? 'bg-forest-700 text-cream-50'
                        : 'text-forest-800 hover:bg-cream-200'
                    )
                  }
                >
                  {portal.label.replace(' Portal', '')}
                </NavLink>
              ))}
            </div>
            <Button asChild variant="outline" size="sm">
              <Link to={ROUTES.HOME}>
                <ArrowLeft className="h-3.5 w-3.5" />
                Public Site
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="container flex-1 py-6 lg:grid lg:grid-cols-12 lg:gap-7">
        <aside
          className={cn(
            'mb-6 lg:col-span-3 lg:mb-0 lg:block',
            sidebarOpen ? 'block' : 'hidden'
          )}
        >
          <div className="sticky top-24 space-y-4 rounded-xl border border-border bg-card p-4 shadow-soft">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-coral-600">
                {portalRoleLabel}
              </p>
              <h2 className="mt-0.5 font-display text-lg font-bold text-forest-900">
                {portalName}
              </h2>
            </div>

            <nav aria-label={`${portalName} navigation`} className="space-y-1">
              {navItems.map((item, idx) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={idx === 0}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'block rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-forest-700 text-cream-50'
                        : 'text-forest-800 hover:bg-cream-100'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="border-t border-border pt-3 lg:hidden">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Switch Portal
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {PORTAL_SHORTCUTS.map((portal) => (
                  <Link
                    key={portal.to}
                    to={portal.to}
                    onClick={() => setSidebarOpen(false)}
                    className="rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium text-forest-800 hover:bg-cream-100"
                  >
                    {portal.label.replace(' Portal', '')}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <main id="portal-main" className="min-w-0 space-y-6 lg:col-span-9">
          <DemoNoticeBanner />
          <Outlet />
        </main>
      </div>
    </div>
  );
}
