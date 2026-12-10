import { useMemo, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CircleMarker } from 'react-leaflet';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileText,
  Heart,
  MapPin,
  ShieldAlert,
} from 'lucide-react';
import { LeafletMapShell } from '@/components/map/LeafletMapShell';
import { AdoptionBrowser } from '@/components/shared/AdoptionBrowser';
import { PageHeader } from '@/components/shared/PageHeader';
import { PortalStatCard } from '@/components/shared/PortalStatCard';
import {
  RescueStatusBadge,
  UrgencyBadge,
} from '@/components/shared/RescueBadges';
import { RescueReportForm } from '@/components/shared/RescueReportForm';
import { EmptyState, ErrorState, LoadingState } from '@/components/shared/StateFeedback';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { buildCitizenCaseRoute, ROUTES } from '@/config/navigation';
import { DEMO_ADOPTION_LISTINGS, DEMO_RESCUE_CASES } from '@/data/demoData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { RescueStatus } from '@/types/rescue';
import { formatCoordinates, SPECIES_LABELS } from '@/utils/format';
import { isNonEmpty, isValidEmail, isValidPhone } from '@/utils/validation';

export function CitizenDashboardPage() {
  useDocumentTitle('Citizen Dashboard');
  const myCases = DEMO_RESCUE_CASES.filter((c) => c.reportedById === 'user-citizen-1');

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Workspace · Bengaluru"
        title="Citizen Dashboard"
        description="Track rescue alerts you have submitted, inspect response timelines, and apply to adopt animals from verified shelters."
        actions={
          <Button asChild variant="coral">
            <Link to={ROUTES.PORTAL_CITIZEN_REPORT}>
              <ShieldAlert className="h-4 w-4" />
              Report Rescue
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <PortalStatCard
          label="My Rescue Reports (Demo)"
          value={myCases.length}
          detail="Active Bengaluru incidents"
          icon={FileText}
          tone="coral"
        />
        <PortalStatCard
          label="Available for Adoption"
          value={DEMO_ADOPTION_LISTINGS.filter((a) => a.status === 'available').length}
          detail="Vaccinated & sterilized"
          icon={Heart}
        />
        <PortalStatCard
          label="Median Dispatch Target"
          value="18 min"
          detail="Bengaluru pilot zone goal"
          icon={Clock}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Rescue Reports</CardTitle>
          <CardDescription>
            Click any case to inspect its dispatch timeline and map pin.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {myCases.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 rounded-xl border border-border bg-cream-50/70 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-forest-700">
                    {item.caseCode}
                  </span>
                  <UrgencyBadge urgency={item.urgency} />
                  <RescueStatusBadge status={item.status} />
                </div>
                <p className="text-sm font-semibold text-forest-900">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.addressLabel}</p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link to={buildCitizenCaseRoute(item.id)}>Case Details</Link>
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export function CitizenReportPage() {
  useDocumentTitle('Report Rescue — Citizen Portal');
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Rescue Intake"
        title="Submit a Rescue Alert"
        description="Log a distressed or injured animal location in Bengaluru for responder dispatch."
      />
      <RescueReportForm />
    </div>
  );
}

export function CitizenReportsPage() {
  useDocumentTitle('My Rescue Reports');
  const [statusFilter, setStatusFilter] = useState<'all' | RescueStatus>('all');
  const [previewState, setPreviewState] = useState<'ready' | 'loading' | 'empty' | 'error'>('ready');

  const reports = useMemo(() => {
    const mine = DEMO_RESCUE_CASES.filter((c) => c.reportedById === 'user-citizen-1');
    return statusFilter === 'all' ? mine : mine.filter((c) => c.status === statusFilter);
  }, [statusFilter]);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Tracking"
        title="My Rescue Reports"
        description="Monitor rescue status transitions from initial report to shelter stabilization."
        actions={
          <Button asChild variant="coral" size="sm">
            <Link to={ROUTES.PORTAL_CITIZEN_REPORT}>New Report</Link>
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <Label htmlFor="citizen-status-filter" className="text-xs">
            Status:
          </Label>
          <Select
            id="citizen-status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | RescueStatus)}
            className="w-44"
          >
            <option value="all">All Statuses</option>
            <option value="reported">Reported</option>
            <option value="dispatched">Dispatched</option>
            <option value="in_treatment">In Treatment</option>
            <option value="stabilized">Stabilized</option>
          </Select>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-muted-foreground">UI State Preview:</span>
          {(['ready', 'loading', 'empty', 'error'] as const).map((state) => (
            <Button
              key={state}
              type="button"
              size="sm"
              variant={previewState === state ? 'default' : 'outline'}
              onClick={() => setPreviewState(state)}
            >
              {state}
            </Button>
          ))}
        </div>
      </div>

      {previewState === 'loading' ? (
        <LoadingState
          title="Loading rescue reports"
          description="Demonstrating the accessible loading state before live Supabase queries."
        />
      ) : null}

      {previewState === 'error' ? (
        <ErrorState
          title="Unable to load rescue reports"
          description="Simulated network error state for UI resilience review."
          onRetry={() => setPreviewState('ready')}
        />
      ) : null}

      {previewState === 'empty' || (previewState === 'ready' && reports.length === 0) ? (
        <EmptyState
          title="No rescue reports match this filter"
          description="You have no rescue alerts under the selected status filter."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setStatusFilter('all');
                setPreviewState('ready');
              }}
            >
              Show All Reports
            </Button>
          }
        />
      ) : null}

      {previewState === 'ready' && reports.length > 0 ? (
        <div className="space-y-3">
          {reports.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{item.caseCode}</Badge>
                    <Badge variant="secondary">{SPECIES_LABELS[item.species]}</Badge>
                    <UrgencyBadge urgency={item.urgency} />
                    <RescueStatusBadge status={item.status} />
                  </div>
                  <h3 className="font-display text-base font-bold text-forest-900">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{item.summary}</p>
                  <p className="flex items-center gap-1.5 text-xs text-forest-800">
                    <MapPin className="h-3.5 w-3.5 text-coral-500" />
                    {item.addressLabel}
                  </p>
                </div>

                <Button asChild size="sm" className="shrink-0">
                  <Link to={buildCitizenCaseRoute(item.id)}>View Timeline</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function RescueCaseDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const rescueCase = DEMO_RESCUE_CASES.find((c) => c.id === id);

  useDocumentTitle(rescueCase ? `Case ${rescueCase.caseCode}` : 'Case Not Found');

  if (!rescueCase) {
    return (
      <EmptyState
        title="Rescue case not found"
        description="The requested case ID does not exist in the Phase 1 demonstration dataset."
        action={
          <Button asChild>
            <Link to={ROUTES.PORTAL_CITIZEN_REPORTS}>Back to Reports</Link>
          </Button>
        }
      />
    );
  }

  return (
    <div className="space-y-6">
      <Button asChild variant="ghost" size="sm">
        <Link to={ROUTES.PORTAL_CITIZEN_REPORTS}>
          <ArrowLeft className="h-4 w-4" />
          Back to Rescue Reports
        </Link>
      </Button>

      <PageHeader
        eyebrow={`${rescueCase.caseCode} · ${rescueCase.wardZone}`}
        title={rescueCase.title}
        description={rescueCase.summary}
      />

      <div className="flex flex-wrap gap-2">
        <Badge variant="secondary">{SPECIES_LABELS[rescueCase.species]}</Badge>
        <UrgencyBadge urgency={rescueCase.urgency} />
        <RescueStatusBadge status={rescueCase.status} />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Dispatch &amp; Care Timeline</CardTitle>
            <CardDescription>{rescueCase.injuryNotes}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {rescueCase.timeline.map((event, index) => (
              <div
                key={`${event.timestamp}-${index}`}
                className="relative border-l-2 border-forest-200 pl-4"
              >
                <span className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-coral-500" />
                <p className="text-xs font-semibold text-coral-600">{event.timestamp}</p>
                <p className="text-sm font-semibold text-forest-900">{event.title}</p>
                <p className="text-xs font-medium text-forest-700">{event.actor}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{event.note}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-4 lg:col-span-5">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Incident Location</CardTitle>
              <CardDescription>
                {rescueCase.addressLabel} ({formatCoordinates(rescueCase.location)})
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LeafletMapShell
                center={rescueCase.location}
                zoom={15}
                className="h-[220px]"
              >
                <CircleMarker
                  center={[rescueCase.location.lat, rescueCase.location.lng]}
                  radius={10}
                  pathOptions={{
                    color: '#A63E28',
                    fillColor: '#E06D53',
                    fillOpacity: 0.9,
                    weight: 2,
                  }}
                />
              </LeafletMapShell>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Assigned Coordination</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs">
              <p>
                <span className="text-muted-foreground">Reporter: </span>
                <span className="font-semibold text-forest-900">
                  {rescueCase.reporterName}
                </span>
              </p>
              <p>
                <span className="text-muted-foreground">Volunteer: </span>
                <span className="font-semibold text-forest-900">
                  {rescueCase.assignedVolunteerName ?? 'Awaiting responder claim'}
                </span>
              </p>
              <p>
                <span className="text-muted-foreground">Shelter: </span>
                <span className="font-semibold text-forest-900">
                  {rescueCase.assignedShelterName ?? 'Pending shelter assignment'}
                </span>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export function CitizenAdoptPage() {
  useDocumentTitle('Adopt — Citizen Portal');
  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Citizen Adoption Center"
        title="Browse Adoptable Animals"
        description="Select any animal profile to review health records and submit an adoption application."
      />
      <AdoptionBrowser />
    </div>
  );
}

export function CitizenProfilePage() {
  useDocumentTitle('Citizen Profile & Settings');
  const [name, setName] = useState('Ananya Rao');
  const [email, setEmail] = useState('ananya.rao@example.in');
  const [phone, setPhone] = useState('+91 98450 11223');
  const [zone, setZone] = useState('East · Indiranagar');
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savedPreview, setSavedPreview] = useState(false);

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavedPreview(false);
    if (!isNonEmpty(name, 2)) {
      setError('Full name is required.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Enter a valid email address.');
      return;
    }
    if (!isValidPhone(phone)) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    setError(null);
    setSavedPreview(true);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Account Settings"
        title="Citizen Profile &amp; Preferences"
        description="Manage your contact details and Bengaluru neighborhood rescue alert preferences."
      />

      <Card>
        <CardHeader>
          <CardTitle>Profile Details (Phase 1 Preview)</CardTitle>
          <CardDescription>
            Changes validate locally; profile persistence connects to Supabase in Phase 2.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="cit-name">Full Name</Label>
                <Input
                  id="cit-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cit-email">Email</Label>
                <Input
                  id="cit-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="cit-phone">Mobile Number</Label>
                <Input
                  id="cit-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="cit-zone">Primary Bengaluru Locality</Label>
                <Input
                  id="cit-zone"
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                />
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-xs text-foreground">
              <input
                type="checkbox"
                checked={alertsEnabled}
                onChange={(e) => setAlertsEnabled(e.target.checked)}
                className="h-4 w-4 accent-forest-700"
              />
              Receive rescue status updates and adoption application notifications
            </label>

            {error ? (
              <p className="flex items-center gap-1.5 text-xs text-destructive">
                <AlertCircle className="h-4 w-4" />
                {error}
              </p>
            ) : null}

            {savedPreview ? (
              <p className="flex items-center gap-1.5 text-xs font-medium text-forest-700">
                <CheckCircle2 className="h-4 w-4" />
                Profile settings validated (Phase 1 UI Preview — Not persisted to DB).
              </p>
            ) : null}

            <Button type="submit">Validate Profile Changes</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
