import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Database,
  HeartHandshake,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { StatusPill } from '@/components/common/StatusPill';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { envConfig, isSupabaseConfigured } from '@/config/env';
import { ROUTES } from '@/config/navigation';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { getSupabaseClient } from '@/services/supabase';
import type { IntegrationStatus } from '@/types/common';

const ARCHITECTURE_LAYERS = [
  {
    name: 'components/',
    purpose: 'Reusable shadcn/ui primitives, brand marks, and Leaflet map shell.',
  },
  {
    name: 'layouts/ & pages/',
    purpose: 'Responsive mobile-first navigation shell and route-level views.',
  },
  {
    name: 'services/ & hooks/',
    purpose: 'Typed Supabase client singleton and reusable React lifecycle hooks.',
  },
  {
    name: 'config/, types/ & utils/',
    purpose: 'Validated env config, domain contracts, and pure helper functions.',
  },
] as const;

export function HomePage() {
  useDocumentTitle('Foundation Overview');

  const supabaseReady = isSupabaseConfigured() && getSupabaseClient() !== null;

  const integrations: IntegrationStatus[] = [
    {
      name: 'Supabase (PostgreSQL, Auth & Storage)',
      configured: supabaseReady,
      details: supabaseReady
        ? 'Client initialized from VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.'
        : 'Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local to connect.',
    },
    {
      name: 'Leaflet + OpenStreetMap',
      configured: true,
      details: `Ready with default center (${envConfig.defaultMapLat}, ${envConfig.defaultMapLng}) and zoom ${envConfig.defaultMapZoom}.`,
    },
    {
      name: 'Gemini API Triage (Planned Phase)',
      configured: envConfig.geminiEnabled,
      details: envConfig.geminiEnabled
        ? 'Feature flag enabled; server-side integration scheduled for a later phase.'
        : 'Disabled in Phase 0. Scheduled for future AI triage & welfare guidance.',
    },
  ];

  return (
    <div className="pb-16">
      {/* Hero section */}
      <section className="border-b border-border/80 bg-gradient-to-b from-cream-50 via-cream-100 to-background">
        <div className="container py-12 sm:py-16 lg:py-20">
          <div className="max-w-3xl space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="success">
                <ShieldCheck className="h-3.5 w-3.5" />
                Production Foundation &middot; Phase 0
              </Badge>
              <Badge variant="coral">Mobile-First &middot; Accessible</Badge>
            </div>

            <h1 className="text-3xl font-bold leading-tight text-forest-900 sm:text-4xl lg:text-5xl">
              Coordinated animal rescue, shelter welfare, and trusted adoption.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              PashuRaksha connects citizens, field rescuers, veterinary clinics, and
              verified shelters on a dependable, transparent platform. This Phase 0
              workspace establishes the typed frontend architecture, design tokens,
              Supabase client boundary, and OpenStreetMap foundation.
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Button asChild size="lg">
                <Link to={ROUTES.MAP}>
                  <MapPin className="h-4 w-4" />
                  Inspect Map Foundation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="#environment-readiness">View Environment Status</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Core pillars */}
      <section className="container mt-10 sm:mt-14" aria-labelledby="pillars-heading">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="pillars-heading" className="text-2xl font-bold text-forest-900">
              Platform Pillars &amp; Roadmap Scope
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Domain boundaries prepared cleanly for phased delivery without mock backends.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Card>
            <CardHeader>
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-coral-50 text-coral-600">
                <Compass className="h-5 w-5" />
              </div>
              <CardTitle>Emergency Rescue Dispatch</CardTitle>
              <CardDescription>
                Geotagged incident intake, urgency classification, and real-time responder
                coordination powered by OpenStreetMap and Supabase.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-forest-50 text-forest-700">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <CardTitle>Verified Welfare &amp; Adoption</CardTitle>
              <CardDescription>
                Transparent medical history, sterilization and vaccination tracking, and
                responsible adoption workflows with shelter verification.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-cream-200 text-forest-700">
                <Sparkles className="h-5 w-5" />
              </div>
              <CardTitle>AI-Assisted Triage (Later Phase)</CardTitle>
              <CardDescription>
                Future Gemini API integration will assist with intake summarization and
                first-aid guidance behind secure server boundaries.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      <div className="container my-10 sm:my-12">
        <Separator />
      </div>

      {/* Environment readiness & architecture */}
      <section
        id="environment-readiness"
        className="container grid gap-6 lg:grid-cols-2"
        aria-label="Environment readiness and architecture"
      >
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2 text-forest-700">
              <Database className="h-5 w-5" />
              <CardTitle>Environment &amp; Service Readiness</CardTitle>
            </div>
            <CardDescription>
              Live inspection of Phase 0 client configuration from{' '}
              <code className="rounded bg-cream-200 px-1.5 py-0.5 text-xs font-medium text-forest-800">
                import.meta.env
              </code>
              . No simulated auth or placeholder APIs are active.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {integrations.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-2 rounded-lg border border-border/80 bg-cream-50/70 p-3.5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-forest-900">{item.name}</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {item.details}
                  </p>
                </div>
                <div className="shrink-0">
                  <StatusPill
                    configured={item.configured}
                    configuredLabel="Ready"
                    unconfiguredLabel="Awaiting Setup"
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2 text-forest-700">
              <Layers className="h-5 w-5" />
              <CardTitle>Modular Frontend Architecture</CardTitle>
            </div>
            <CardDescription>
              Clear separation of concerns to keep Phase 1+ feature growth predictable and
              maintainable.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {ARCHITECTURE_LAYERS.map((layer) => (
              <div
                key={layer.name}
                className="rounded-lg border border-border/80 bg-cream-50/70 p-3.5"
              >
                <p className="font-mono text-xs font-semibold text-forest-700">
                  src/{layer.name}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {layer.purpose}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
