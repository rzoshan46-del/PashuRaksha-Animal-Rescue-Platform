export interface NavItem {
  label: string;
  to: string;
  description?: string;
}

export const ROUTES = {
  HOME: '/',
  REPORT: '/report',
  MAP: '/map',
  ADOPT: '/adopt',
  ANIMAL_PROFILE: '/animals/:id',
  VOLUNTEER: '/volunteer',
  ABOUT: '/about',
  AUTH: '/auth',
  PORTAL_CITIZEN: '/portal/citizen',
  PORTAL_CITIZEN_REPORT: '/portal/citizen/report',
  PORTAL_CITIZEN_REPORTS: '/portal/citizen/reports',
  PORTAL_CITIZEN_CASE: '/portal/citizen/cases/:id',
  PORTAL_CITIZEN_ADOPT: '/portal/citizen/adopt',
  PORTAL_CITIZEN_PROFILE: '/portal/citizen/profile',
  PORTAL_VOLUNTEER: '/portal/volunteer',
  PORTAL_VOLUNTEER_AVAILABLE: '/portal/volunteer/available',
  PORTAL_VOLUNTEER_ASSIGNED: '/portal/volunteer/assigned',
  PORTAL_VOLUNTEER_HISTORY: '/portal/volunteer/history',
  PORTAL_VOLUNTEER_AVAILABILITY: '/portal/volunteer/availability',
  PORTAL_VOLUNTEER_PROFILE: '/portal/volunteer/profile',
  PORTAL_NGO: '/portal/ngo',
  PORTAL_NGO_RESCUES: '/portal/ngo/rescues',
  PORTAL_NGO_ANIMALS: '/portal/ngo/animals',
  PORTAL_NGO_ADOPTIONS: '/portal/ngo/adoptions',
  PORTAL_NGO_MEDICAL: '/portal/ngo/medical',
  PORTAL_NGO_PROFILE: '/portal/ngo/profile',
  PORTAL_ADMIN: '/portal/admin',
  PORTAL_ADMIN_RESCUES: '/portal/admin/rescues',
  PORTAL_ADMIN_NGOS: '/portal/admin/ngos',
  PORTAL_ADMIN_USERS: '/portal/admin/users',
  PORTAL_ADMIN_ADOPTIONS: '/portal/admin/adoptions',
} as const;

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: ROUTES.HOME, description: 'Public platform overview' },
  { label: 'Report Rescue', to: ROUTES.REPORT, description: 'Submit an animal rescue alert' },
  { label: 'Rescue Map', to: ROUTES.MAP, description: 'Live Bengaluru rescue & shelter map' },
  { label: 'Adopt', to: ROUTES.ADOPT, description: 'Browse animals ready for homes' },
  { label: 'Volunteer', to: ROUTES.VOLUNTEER, description: 'Join local rescue responders' },
  { label: 'About', to: ROUTES.ABOUT, description: 'Mission, Bengaluru focus & contact' },
];

export const PORTAL_SHORTCUTS: NavItem[] = [
  { label: 'Citizen Portal', to: ROUTES.PORTAL_CITIZEN, description: 'Reports, adoptions & profile' },
  { label: 'Volunteer Portal', to: ROUTES.PORTAL_VOLUNTEER, description: 'Dispatch queue & availability' },
  { label: 'NGO & Shelter Portal', to: ROUTES.PORTAL_NGO, description: 'Shelter animals, medical & cases' },
  { label: 'Admin Portal', to: ROUTES.PORTAL_ADMIN, description: 'Verification, moderation & metrics' },
];

export const CITIZEN_PORTAL_NAV: NavItem[] = [
  { label: 'Dashboard', to: ROUTES.PORTAL_CITIZEN },
  { label: 'Report Animal', to: ROUTES.PORTAL_CITIZEN_REPORT },
  { label: 'My Rescue Reports', to: ROUTES.PORTAL_CITIZEN_REPORTS },
  { label: 'Adopt Animals', to: ROUTES.PORTAL_CITIZEN_ADOPT },
  { label: 'Profile & Settings', to: ROUTES.PORTAL_CITIZEN_PROFILE },
];

export const VOLUNTEER_PORTAL_NAV: NavItem[] = [
  { label: 'Dashboard', to: ROUTES.PORTAL_VOLUNTEER },
  { label: 'Available Requests', to: ROUTES.PORTAL_VOLUNTEER_AVAILABLE },
  { label: 'Assigned Cases', to: ROUTES.PORTAL_VOLUNTEER_ASSIGNED },
  { label: 'Rescue History', to: ROUTES.PORTAL_VOLUNTEER_HISTORY },
  { label: 'Availability', to: ROUTES.PORTAL_VOLUNTEER_AVAILABILITY },
  { label: 'Volunteer Profile', to: ROUTES.PORTAL_VOLUNTEER_PROFILE },
];

export const NGO_PORTAL_NAV: NavItem[] = [
  { label: 'Organization Dashboard', to: ROUTES.PORTAL_NGO },
  { label: 'Rescue Case Management', to: ROUTES.PORTAL_NGO_RESCUES },
  { label: 'Animal Management', to: ROUTES.PORTAL_NGO_ANIMALS },
  { label: 'Adoption Listings', to: ROUTES.PORTAL_NGO_ADOPTIONS },
  { label: 'Medical Records', to: ROUTES.PORTAL_NGO_MEDICAL },
  { label: 'Organization Profile', to: ROUTES.PORTAL_NGO_PROFILE },
];

export const ADMIN_PORTAL_NAV: NavItem[] = [
  { label: 'Platform Overview', to: ROUTES.PORTAL_ADMIN },
  { label: 'Rescue Report Management', to: ROUTES.PORTAL_ADMIN_RESCUES },
  { label: 'NGO Verification', to: ROUTES.PORTAL_ADMIN_NGOS },
  { label: 'User Management', to: ROUTES.PORTAL_ADMIN_USERS },
  { label: 'Adoption Moderation', to: ROUTES.PORTAL_ADMIN_ADOPTIONS },
];

export function buildAnimalProfileRoute(id: string): string {
  return `/animals/${id}`;
}

export function buildCitizenCaseRoute(id: string): string {
  return `/portal/citizen/cases/${id}`;
}
