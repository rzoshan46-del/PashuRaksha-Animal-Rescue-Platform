import { ArrowLeft, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LeafletMapShell } from '@/components/map/LeafletMapShell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { MAP_CONFIG } from '@/config/map';
import { ROUTES } from '@/config/navigation';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { formatCoordinates } from '@/utils/format';

export function MapFoundationPage() {
  useDocumentTitle('Map Foundation');

  return (
    <div className="container py-8 sm:py-12">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge variant="success">Leaflet + OpenStreetMap</Badge>
            <Badge variant="secondary">
              Center: {formatCoordinates(MAP_CONFIG.defaultCenter)}
            </Badge>
          </div>
          <h1 className="text-2xl font-bold text-forest-900 sm:text-3xl">
            Spatial Map Foundation
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Base OpenStreetMap tile layer configured via{' '}
            <code className="rounded bg-cream-200 px-1.5 py-0.5 text-xs text-forest-800">
              src/config/map.ts
            </code>
            . Rescue incident pins and verified shelter layers will mount onto this shell
            in subsequent phases.
          </p>
        </div>

        <Button asChild variant="outline" className="self-start">
          <Link to={ROUTES.HOME}>
            <ArrowLeft className="h-4 w-4" />
            Back to Overview
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center gap-2 text-forest-700">
            <MapPin className="h-5 w-5 text-coral-500" />
            <CardTitle>Interactive Tile Canvas</CardTitle>
          </div>
          <CardDescription>
            Zero-cost OpenStreetMap tiles with accessible region landmarks and responsive
            container sizing.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LeafletMapShell className="h-[420px] sm:h-[500px]" />
        </CardContent>
      </Card>
    </div>
  );
}
