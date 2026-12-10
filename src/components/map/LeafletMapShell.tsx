import type { ReactNode } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import { MAP_CONFIG } from '@/config/map';
import type { Coordinates } from '@/types/common';
import { cn } from '@/utils/cn';

interface LeafletMapShellProps {
  center?: Coordinates;
  zoom?: number;
  className?: string;
  ariaLabel?: string;
  children?: ReactNode;
}

/**
 * Reusable Leaflet + OpenStreetMap container foundation.
 * Future phases will mount rescue pins, shelter markers, and clustering layers inside `children`.
 */
export function LeafletMapShell({
  center = MAP_CONFIG.defaultCenter,
  zoom = MAP_CONFIG.defaultZoom,
  className,
  ariaLabel = 'PashuRaksha interactive OpenStreetMap view',
  children,
}: LeafletMapShellProps) {
  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={cn(
        'relative overflow-hidden rounded-xl border border-border bg-cream-200 shadow-soft',
        className
      )}
    >
      <MapContainer
        center={[center.lat, center.lng]}
        zoom={zoom}
        minZoom={MAP_CONFIG.minZoom}
        maxZoom={MAP_CONFIG.maxZoom}
        scrollWheelZoom={false}
        className="h-full w-full min-h-[340px]"
      >
        <TileLayer
          attribution={MAP_CONFIG.tileAttribution}
          url={MAP_CONFIG.tileUrl}
        />
        {children}
      </MapContainer>
    </div>
  );
}
