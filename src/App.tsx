import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {
  ADMIN_PORTAL_NAV,
  CITIZEN_PORTAL_NAV,
  NGO_PORTAL_NAV,
  ROUTES,
  VOLUNTEER_PORTAL_NAV,
} from '@/config/navigation';
import { MainLayout } from '@/layouts/MainLayout';
import { PortalLayout } from '@/layouts/PortalLayout';
import { AboutPage } from '@/pages/AboutPage';
import { AdoptPage } from '@/pages/AdoptPage';
import { AnimalProfilePage } from '@/pages/AnimalProfilePage';
import { AuthPage } from '@/pages/AuthPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ReportRescuePage } from '@/pages/ReportRescuePage';
import { RescueMapPage } from '@/pages/RescueMapPage';
import { VolunteerPage } from '@/pages/VolunteerPage';
import {
  AdminAdoptionModerationPage,
  AdminNgoVerificationPage,
  AdminOverviewPage,
  AdminRescueManagementPage,
  AdminUserManagementPage,
} from '@/pages/portals/AdminPortalPages';
import {
  CitizenAdoptPage,
  CitizenDashboardPage,
  CitizenProfilePage,
  CitizenReportPage,
  CitizenReportsPage,
  RescueCaseDetailsPage,
} from '@/pages/portals/CitizenPortalPages';
import {
  NgoAdoptionListingsPage,
  NgoAnimalManagementPage,
  NgoDashboardPage,
  NgoMedicalRecordsPage,
  NgoProfilePage,
  NgoRescueManagementPage,
} from '@/pages/portals/NgoPortalPages';
import {
  VolunteerAssignedCasesPage,
  VolunteerAvailabilityPage,
  VolunteerAvailableCasesPage,
  VolunteerDashboardPage,
  VolunteerHistoryPage,
  VolunteerProfilePage,
} from '@/pages/portals/VolunteerPortalPages';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Website */}
        <Route element={<MainLayout />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.REPORT} element={<ReportRescuePage />} />
          <Route path={ROUTES.MAP} element={<RescueMapPage />} />
          <Route path={ROUTES.ADOPT} element={<AdoptPage />} />
          <Route path={ROUTES.ANIMAL_PROFILE} element={<AnimalProfilePage />} />
          <Route path={ROUTES.VOLUNTEER} element={<VolunteerPage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />
          <Route path={ROUTES.AUTH} element={<AuthPage />} />
        </Route>

        {/* Citizen Portal */}
        <Route
          path={ROUTES.PORTAL_CITIZEN}
          element={
            <PortalLayout
              portalName="Citizen Portal"
              portalRoleLabel="Citizen"
              navItems={CITIZEN_PORTAL_NAV}
            />
          }
        >
          <Route index element={<CitizenDashboardPage />} />
          <Route path="report" element={<CitizenReportPage />} />
          <Route path="reports" element={<CitizenReportsPage />} />
          <Route path="cases/:id" element={<RescueCaseDetailsPage />} />
          <Route path="adopt" element={<CitizenAdoptPage />} />
          <Route path="profile" element={<CitizenProfilePage />} />
        </Route>

        {/* Volunteer Portal */}
        <Route
          path={ROUTES.PORTAL_VOLUNTEER}
          element={
            <PortalLayout
              portalName="Volunteer Portal"
              portalRoleLabel="Volunteer"
              navItems={VOLUNTEER_PORTAL_NAV}
            />
          }
        >
          <Route index element={<VolunteerDashboardPage />} />
          <Route path="available" element={<VolunteerAvailableCasesPage />} />
          <Route path="assigned" element={<VolunteerAssignedCasesPage />} />
          <Route path="history" element={<VolunteerHistoryPage />} />
          <Route path="availability" element={<VolunteerAvailabilityPage />} />
          <Route path="profile" element={<VolunteerProfilePage />} />
        </Route>

        {/* NGO & Shelter Portal */}
        <Route
          path={ROUTES.PORTAL_NGO}
          element={
            <PortalLayout
              portalName="NGO & Shelter Portal"
              portalRoleLabel="NGO / Shelter"
              navItems={NGO_PORTAL_NAV}
            />
          }
        >
          <Route index element={<NgoDashboardPage />} />
          <Route path="rescues" element={<NgoRescueManagementPage />} />
          <Route path="animals" element={<NgoAnimalManagementPage />} />
          <Route path="adoptions" element={<NgoAdoptionListingsPage />} />
          <Route path="medical" element={<NgoMedicalRecordsPage />} />
          <Route path="profile" element={<NgoProfilePage />} />
        </Route>

        {/* Admin Portal */}
        <Route
          path={ROUTES.PORTAL_ADMIN}
          element={
            <PortalLayout
              portalName="Admin Portal"
              portalRoleLabel="Platform Admin"
              navItems={ADMIN_PORTAL_NAV}
            />
          }
        >
          <Route index element={<AdminOverviewPage />} />
          <Route path="rescues" element={<AdminRescueManagementPage />} />
          <Route path="ngos" element={<AdminNgoVerificationPage />} />
          <Route path="users" element={<AdminUserManagementPage />} />
          <Route path="adoptions" element={<AdminAdoptionModerationPage />} />
        </Route>

        {/* Fallback */}
        <Route element={<MainLayout />}>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
