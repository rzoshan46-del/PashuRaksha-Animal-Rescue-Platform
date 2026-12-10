export interface Coordinates {
  lat: number;
  lng: number;
}

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error';

export interface IntegrationStatus {
  name: string;
  configured: boolean;
  details: string;
}
