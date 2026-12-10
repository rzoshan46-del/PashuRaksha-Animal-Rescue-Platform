import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  History,
  MapPin,
  Radio,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { PortalStatCard } from '@/components/shared/PortalStatCard';
import {
  RescueStatusBadge,
  UrgencyBadge,
} from '@/components/shared/RescueBadges';
import { EmptyState } from '@/components/shared/StateFeedback';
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
import { DEMO_RESCUE_CASES } from '@/data/demoData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { UrgencyLevel } from '@/types/rescue';
import { SPECIES_LABELS } from '@/utils/format';
import { isNonEmpty, isValidPhone } from '@/utils/validation';

export function VolunteerDashboardPage() {
  useDocumentTitle('Volunteer Dashboard');
  const openRequests = DEMO_RESCUE_CASES.filter((c) => c.status === 'reported');
  const assignedCases = DEMO_RESCUE_CASES.filter(
    (c) => c.assignedVolunteerName === 'Karthik Gowda'
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Volunteer Responder · Bengaluru"
        title="Volunteer Dashboard"
        description="Review incoming rescue alerts near your Bengaluru zones, manage active dispatches, and keep your shift availability updated."
        actions={
          <Button asChild variant="coral">
            <Link to={ROUTES.PORTAL_VOLUNTEER_AVAILABLE}>Browse Open Alerts</Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <PortalStatCard
          label="Open Rescue Requests"
          value={openRequests.length}
          detail="Awaiting responder claim"
          icon={Radio}
          tone="coral"
        />
        <PortalStatCard
          label="My Active Assignments"
          value={assignedCases.length}
          detail="East & North Bengaluru"
          icon={ClipboardCheck}
        />
        <PortalStatCard
          label="Completed History (Demo)"
          value={14}
          detail="Last 90 days sample"
          icon={History}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Priority Open Request</CardTitle>
          <CardDescription>
            Claiming a dispatch connects to real-time Supabase updates in Phase 2.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {openRequests.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 rounded-xl border border-border bg-cream-50/80 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{item.caseCode}</Badge>
                  <UrgencyBadge urgency={item.urgency} />
                  <Badge variant="secondary">{item.wardZone}</Badge>
                </div>
                <p className="text-sm font-semibold text-forest-900">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.addressLabel}</p>
              </div>
              <Button asChild size="sm">
                <Link to={buildCitizenCaseRoute(item.id)}>Inspect Case</Link>
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export function VolunteerAvailableCasesPage() {
  useDocumentTitle('Available Rescue Requests');
  const [urgencyFilter, setUrgencyFilter] = useState<'all' | UrgencyLevel>('all');
  const [claimedPreviewId, setClaimedPreviewId] = useState<string | null>(null);

  const cases = DEMO_RESCUE_CASES.filter(
    (c) =>
      (c.status === 'reported' || c.status === 'dispatched') &&
      (urgencyFilter === 'all' || c.urgency === urgencyFilter)
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Dispatch Queue"
        title="Available Rescue Requests"
        description="Unclaimed or active Bengaluru incidents filtered by triage urgency."
      />

      <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
        <Label htmlFor="vol-urgency-filter" className="text-xs">
          Filter Urgency:
        </Label>
        <Select
          id="vol-urgency-filter"
          value={urgencyFilter}
          onChange={(e) => setUrgencyFilter(e.target.value as 'all' | UrgencyLevel)}
          className="w-48"
        >
          <option value="all">All Urgencies</option>
          <option value="critical">Critical</option>
          <option value="high">High Priority</option>
          <option value="moderate">Moderate</option>
          <option value="low">Low</option>
        </Select>
      </div>

      {cases.length === 0 ? (
        <EmptyState
          title="No requests match this urgency level"
          description="Try selecting All Urgencies to inspect every open Bengaluru rescue alert."
        />
      ) : (
        <div className="space-y-3">
          {cases.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{item.caseCode}</Badge>
                    <Badge variant="secondary">{SPECIES_LABELS[item.species]}</Badge>
                    <UrgencyBadge urgency={item.urgency} />
                    <RescueStatusBadge status={item.status} />
                  </div>
                  <p className="text-base font-bold text-forest-900">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.summary}</p>
                  <p className="flex items-center gap-1 text-xs text-forest-800">
                    <MapPin className="h-3.5 w-3.5 text-coral-500" />
                    {item.addressLabel}
                  </p>
                  {claimedPreviewId === item.id ? (
                    <p className="text-xs font-medium text-forest-700">
                      Dispatch claim preview triggered (not persisted until Phase 2 Supabase sync).
                    </p>
                  ) : null}
                </div>
                <div className="flex shrink-0 gap-2">
                  <Button
                    type="button"
                    variant="coral"
                    size="sm"
                    onClick={() => setClaimedPreviewId(item.id)}
                  >
                    Preview Claim
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <Link to={buildCitizenCaseRoute(item.id)}>Details</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export function VolunteerAssignedCasesPage() {
  useDocumentTitle('Assigned Rescue Cases');
  const assigned = DEMO_RESCUE_CASES.filter((c) => c.assignedVolunteerName !== null);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Active Fieldwork"
        title="Assigned Rescue Cases"
        description="Active rescues assigned to volunteer responders and partner Bengaluru shelters."
      />

      <div className="space-y-3">
        {assigned.map((item) => (
          <Card key={item.id}>
            <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{item.caseCode}</Badge>
                  <UrgencyBadge urgency={item.urgency} />
                  <RescueStatusBadge status={item.status} />
                </div>
                <p className="text-base font-semibold text-forest-900">{item.title}</p>
                <p className="text-xs text-muted-foreground">
                  Responder: {item.assignedVolunteerName} &middot; Shelter:{' '}
                  {item.assignedShelterName ?? 'Pending'}
                </p>
              </div>
              <Button asChild size="sm">
                <Link to={buildCitizenCaseRoute(item.id)}>Update / Timeline</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function VolunteerHistoryPage() {
  useDocumentTitle('Volunteer Rescue History');
  const stabilized = DEMO_RESCUE_CASES.filter(
    (c) => c.status === 'stabilized' || c.status === 'in_treatment'
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Completed & Stabilized Log"
        title="Rescue History"
        description="Chronological record of past animal rescues and shelter handoffs."
      />

      <Card>
        <CardContent className="divide-y divide-border p-0">
          {stabilized.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-forest-700">
                    {item.caseCode}
                  </span>
                  <RescueStatusBadge status={item.status} />
                </div>
                <p className="text-sm font-semibold text-forest-900">{item.title}</p>
                <p className="text-xs text-muted-foreground">
                  Handoff: {item.assignedShelterName ?? 'Field treatment'}
                </p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link to={buildCitizenCaseRoute(item.id)}>View Record</Link>
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export function VolunteerAvailabilityPage() {
  useDocumentTitle('Volunteer Availability Settings');
  const [onDuty, setOnDuty] = useState(true);
  const [shiftWindow, setShiftWindow] = useState('Morning & Evening (07:00–11:00, 17:00–21:00)');
  const [radiusKm, setRadiusKm] = useState('8');
  const [saved, setSaved] = useState(false);

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Shift Coordination"
        title="Availability Settings"
        description="Configure your active dispatch status, shift hours, and travel radius in Bengaluru."
      />

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 text-forest-700">
            <CalendarClock className="h-5 w-5" />
            <CardTitle>Dispatch Availability (Phase 1 Preview)</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <label className="flex items-center gap-3 rounded-xl border border-border bg-cream-50 p-4 text-sm font-medium">
              <input
                type="checkbox"
                checked={onDuty}
                onChange={(e) => {
                  setOnDuty(e.target.checked);
                  setSaved(false);
                }}
                className="h-4 w-4 accent-forest-700"
              />
              <span>
                Available for emergency dispatch alerts ({onDuty ? 'On Duty' : 'Paused'})
              </span>
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="shift-window">Preferred Shift Window</Label>
                <Select
                  id="shift-window"
                  value={shiftWindow}
                  onChange={(e) => {
                    setShiftWindow(e.target.value);
                    setSaved(false);
                  }}
                >
                  <option>Morning &amp; Evening (07:00–11:00, 17:00–21:00)</option>
                  <option>Daytime Weekdays (09:00–18:00)</option>
                  <option>Weekend Emergency Standby</option>
                  <option>Night Rescue Standby (21:00–06:00)</option>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="radius-km">Response Radius (km)</Label>
                <Select
                  id="radius-km"
                  value={radiusKm}
                  onChange={(e) => {
                    setRadiusKm(e.target.value);
                    setSaved(false);
                  }}
                >
                  <option value="5">Within 5 km</option>
                  <option value="8">Within 8 km</option>
                  <option value="15">Within 15 km</option>
                </Select>
              </div>
            </div>

            {saved ? (
              <p className="flex items-center gap-1.5 text-xs font-medium text-forest-700">
                <CheckCircle2 className="h-4 w-4" />
                Availability preferences validated locally (Phase 1 preview — not persisted).
              </p>
            ) : null}

            <Button type="submit">Save Availability Preview</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export function VolunteerProfilePage() {
  useDocumentTitle('Volunteer Profile');
  const [name, setName] = useState('Karthik Gowda');
  const [phone, setPhone] = useState('+91 99001 44556');
  const [zone, setZone] = useState('Indiranagar & Hebbal Corridor');
  const [equipment, setEquipment] = useState('Soft carrier, slip lead, leather gloves, first-aid kit');
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(false);
    if (!isNonEmpty(name, 2)) {
      setError('Enter your name.');
      return;
    }
    if (!isValidPhone(phone)) {
      setError('Enter a valid 10-digit Indian mobile number.');
      return;
    }
    setError(null);
    setSaved(true);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Responder Credentials"
        title="Volunteer Profile"
        description="Maintain your rescue gear list, Bengaluru service zones, and responder contact details."
      />

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="vp-name">Responder Name</Label>
                <Input
                  id="vp-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="vp-phone">Contact Phone</Label>
                <Input
                  id="vp-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="vp-zone">Assigned Bengaluru Zones</Label>
              <Input
                id="vp-zone"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="vp-gear">Available Rescue Gear</Label>
              <Input
                id="vp-gear"
                value={equipment}
                onChange={(e) => setEquipment(e.target.value)}
              />
            </div>

            {error ? (
              <p className="flex items-center gap-1.5 text-xs text-destructive">
                <AlertCircle className="h-4 w-4" />
                {error}
              </p>
            ) : null}
            {saved ? (
              <p className="flex items-center gap-1.5 text-xs font-medium text-forest-700">
                <CheckCircle2 className="h-4 w-4" />
                Volunteer profile validated locally (Phase 1 preview — not persisted).
              </p>
            ) : null}

            <Button type="submit">Validate Volunteer Profile</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
