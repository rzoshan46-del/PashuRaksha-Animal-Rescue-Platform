import type { Coordinates } from '@/types/common';
import type { AnimalSpecies } from '@/types/rescue';

/**
 * Formats latitude and longitude into a concise readable coordinate pair.
 */
export function formatCoordinates(coords: Coordinates, precision = 4): string {
  return `${coords.lat.toFixed(precision)}, ${coords.lng.toFixed(precision)}`;
}

export const SPECIES_LABELS: Record<AnimalSpecies, string> = {
  dog: 'Dog',
  cat: 'Cat',
  cattle: 'Cattle',
  bird: 'Bird',
  other: 'Other Animal',
};
