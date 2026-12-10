import { envConfig } from '@/config/env';
import type { Coordinates } from '@/types/common';

export const MAP_CONFIG = {
  defaultCenter: {
    lat: envConfig.defaultMapLat,
    lng: envConfig.defaultMapLng,
  } satisfies Coordinates,
  defaultZoom: envConfig.defaultMapZoom,
  minZoom: 3,
  maxZoom: 18,
  tileUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
  tileAttribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
} as const;
