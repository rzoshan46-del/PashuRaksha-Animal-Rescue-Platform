export interface NavItem {
  label: string;
  to: string;
  description?: string;
}

export const ROUTES = {
  HOME: '/',
  MAP: '/map',
} as const;

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  {
    label: 'Overview',
    to: ROUTES.HOME,
    description: 'Platform foundation and architecture readiness',
  },
  {
    label: 'Map Foundation',
    to: ROUTES.MAP,
    description: 'OpenStreetMap & Leaflet spatial canvas',
  },
];
