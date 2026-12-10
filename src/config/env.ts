export interface AppEnvConfig {
  appName: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
  defaultMapLat: number;
  defaultMapLng: number;
  defaultMapZoom: number;
  geminiEnabled: boolean;
}

function parseNumber(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export const envConfig: AppEnvConfig = {
  appName: import.meta.env.VITE_APP_NAME?.trim() || 'PashuRaksha',
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL?.trim() || '',
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || '',
  defaultMapLat: parseNumber(import.meta.env.VITE_DEFAULT_MAP_LAT, 12.9716),
  defaultMapLng: parseNumber(import.meta.env.VITE_DEFAULT_MAP_LNG, 77.5946),
  defaultMapZoom: parseNumber(import.meta.env.VITE_DEFAULT_MAP_ZOOM, 12),
  geminiEnabled: import.meta.env.VITE_GEMINI_ENABLED === 'true',
};

export function isSupabaseConfigured(): boolean {
  return Boolean(envConfig.supabaseUrl && envConfig.supabaseAnonKey);
}
