import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CircleMarker, Popup } from 'react-leaflet';
import { LeafletMapShell } from '@/components/map/LeafletMapShell';
import { DemoNoticeBanner } from '@/components/shared/DemoNoticeBanner';
import { PageHeader } from '@/components/shared/PageHeader';
import {
  RescueStatusBadge,
  UrgencyBadge,
} from '@/components/shared/RescueBadges';
import { SPECIES_LABELS } from '@/utils/format';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { buildCitizenCaseRoute, ROUTES } from '@/config/navigation';
import { DEMO_RESCUE_CASES, DEMO_SHELTERS } from '@/data/demoData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function RescueMapPage() {
  useDocumentTitle('Rescue Map');

  const [showCases, setShowCases] = useState(true);
  const [showShelters, setShowShelters] = useState(true);

  const activeCaseCount = useMemo(
    () => DEMO_RESCUE_CASES.filter((c) => c.status !== 'closed').length,
    []
  );

  return (
    <div className="container space-y-6 py-8 sm:py-12">
      <PageHeader
        eyebrow="OpenStreetMap + Leaflet · Bengaluru"
        title="Live Rescue & Shelter Map"
        description="Spatial overview of demonstration rescue incidents and partner animal shelters across Bengaluru."
        actions={
          <Button asChild variant="coral">
            <Link to={ROUTES.REPORT}>Report Rescue Case</Link>
          </Button>
        }
      />

      <DemoNoticeBanner />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant={showCases ? 'coral' : 'outline'}
            onClick={() => setShowCases((prev) => !prev)}
          >
            Rescue Cases ({activeCaseCount})
          </Button>
          <Button
            type="button"
            size="sm"
            variant={showShelters ? 'default' : 'outline'}
            onClick={() => setShowShelters((prev) => !prev)}
          >
            Partner Shelters ({DEMO_SHELTERS.length})
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Click any coral (rescue) or forest-green (shelter) marker for details.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <LeafletMapShell
            center={{ lat: 12.9716, lng: 77.5946 }}
            zoom={12}
            className="h-[460px] sm:h-[540px]"
          >
            {showCases
              ? DEMO_RESCUE_CASES.map((item) => (
                  <CircleMarker
                    key={item.id}
                    center={[item.location.lat, item.location.lng]}
                    radius={10}
                    pathOptions={{
                      color: '#A63E28',
                      fillColor: '#E06D53',
                      fillOpacity: 0.85,
                      weight: 2,
                    }}
                  >
                    <Popup>
                      <div className="space-y-1.5 text-xs">
                        <p className="font-bold text-forest-900">
                          {item.caseCode} &middot; {SPECIES_LABELS[item.species]}
                        </p>
                        <p>{item.title}</p>
                        <p className="text-muted-foreground">{item.addressLabel}</p>
                        <Link
                          to={buildCitizenCaseRoute(item.id)}
                          className="inline-block font-semibold text-forest-700 underline"
                        >
                          Inspect Case Details
                        </Link>
                      </div>
                    </Popup>
                  </CircleMarker>
                ))
              : null}

            {showShelters
              ? DEMO_SHELTERS.map((shelter) => (
                  <CircleMarker
                    key={shelter.id}
                    center={[shelter.location.lat, shelter.location.lng]}
                    radius={9}
                    pathOptions={{
                      color: '#143326',
                      fillColor: '#1B4332',
                      fillOpacity: 0.9,
                      weight: 2,
                    }}
                  >
                    <Popup>
                      <div className="space-y-1 text-xs">
                        <p className="font-bold text-forest-900">{shelter.name}</p>
                        <p>{shelter.zone}</p>
                        <p className="text-muted-foreground">
                          Capacity: {shelter.capacityUsed}/{shelter.capacityTotal}
                        </p>
                      </div>
                    </Popup>
                  </CircleMarker>
                ))
              : null}
          </LeafletMapShell>
        </div>

        <div className="space-y-3 lg:col-span-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Active Demonstration Cases</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {DEMO_RESCUE_CASES.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-border/80 bg-cream-50/70 p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-mono text-xs font-semibold text-forest-700">
                      {item.caseCode}
                    </span>
                    <div className="flex gap-1">
                      <UrgencyBadge urgency={item.urgency} />
                      <RescueStatusBadge status={item.status} />
                    </div>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-forest-900">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.addressLabel}
                  </p>
                  <Link
                    to={buildCitizenCaseRoute(item.id)}
                    className="mt-2 inline-block text-xs font-semibold text-forest-700 hover:underline"
                  >
                    Open Case Timeline &rarr;
                  </Link>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
