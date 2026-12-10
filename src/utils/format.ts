import type { Coordinates } from '@/types/common';

/**
 * Formats latitude and longitude into a concise readable coordinate pair.
 */
export function formatCoordinates(coords: Coordinates, precision = 4): string {
  return `${coords.lat.toFixed(precision)}, ${coords.lng.toFixed(precision)}`;
}
