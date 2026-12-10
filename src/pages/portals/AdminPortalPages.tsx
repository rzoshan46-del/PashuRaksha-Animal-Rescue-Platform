import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Building2,
  CheckCircle2,
  ShieldAlert,
  ShieldCheck,
  Users,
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
import { Select } from '@/components/ui/select';
import { buildCitizenCaseRoute } from '@/config/navigation';
import {
  DEMO_ACTIVITY_SERIES,
  DEMO_ADOPTION_MODERATION,
  DEMO_RESCUE_CASES,
  DEMO_SHELTERS,
  DEMO_USERS,
} from '@/data/demoData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { UserRole } from '@/types/rescue';
import { SPECIES_LABELS } from '@/utils/format';

export function AdminOverviewPage() {
  useDocumentTitle('Admin Platform Overview');
  const maxRescues = Math.max(...DEMO_ACTIVITY_SERIES.map((d) => d.rescues));

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Platform Governance · Bengaluru"
        title="Admin Platform Overview"
        description="Monitor city-wide rescue responsiveness, NGO verification queues, adoption moderation, and weekly activity trends."
      />

      <div className="grid gap-4 sm:grid-cols-4">
        <PortalStatCard
          label="Active Rescue Reports"
          value={DEMO_RESCUE_CASES.length}
          detail="Demonstration cases"
          icon={ShieldAlert}
          tone="coral"
        />
        <PortalStatCard
          label="Pending NGO Checks"
          value={DEMO_SHELTERS.filter((s) => !s.verified).length}
          detail="Awaiting document review"
          icon={Building2}
        />
        <PortalStatCard
          label="Registered Accounts (Demo)"
          value={DEMO_USERS.length}
          detail="Citizens, responders, NGOs"
          icon={Users}
        />
        <PortalStatCard
          label="Moderation Queue"
          value={DEMO_ADOPTION_MODERATION.length}
          detail="Adoption listings reviewed"
          icon={ShieldCheck}
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2 text-forest-700">
            <BarChart3 className="h-5 w-5" />
            <CardTitle>Weekly Rescue &amp; Adoption Activity (Demonstration Metrics)</CardTitle>
          </div>
          <CardDescription>
            Illustrative Bengaluru 7-day coordination volume prepared for Phase 2 telemetry.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 items-end gap-3 pt-4">
            {DEMO_ACTIVITY_SERIES.map((point) => {
              const rescueHeight = Math.round((point.rescues / maxRescues) * 120);
              const adoptionHeight = Math.max(12, Math.round((point.adoptions / maxRescues) * 120));
              return (
                <div key={point.day} className="flex flex-col items-center gap-2">
                  <div className="flex items-end gap-1.5 h-32">
                    <div
                      title={`${point.rescues} rescues`}
                      style={{ height: `${rescueHeight}px` }}
                      className="w-3.5 rounded-t bg-forest-700 sm:w-4"
                    />
                    <div
                      title={`${point.adoptions} adoptions`}
                      style={{ height: `${adoptionHeight}px` }}
                      className="w-3.5 rounded-t bg-coral-500 sm:w-4"
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-xs font-semibold text-forest-900">{point.day}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {point.rescues}R / {point.adoptions}A
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-4 border-t border-border pt-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-forest-700" />
              Rescue Reports (R)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-coral-500" />
              Completed Adoptions (A)
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function AdminRescueManagementPage() {
  useDocumentTitle('Rescue Report Management — Admin');
  const [search, setSearch] = useState('');

  const filtered = DEMO_RESCUE_CASES.filter(
    (c) =>
      !search.trim() ||
      c.caseCode.toLowerCase().includes(search.toLowerCase()) ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.wardZone.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Operations Escalation"
        title="Rescue Report Management"
        description="Audit open rescue alerts, escalation SLAs, and shelter assignments across Bengaluru."
      />

      <Input
        aria-label="Search rescue reports by code, title, or zone"
        placeholder="Search case code, title, or Bengaluru zone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No rescue cases match your search"
          description="Clear the search field to display all demonstration rescue alerts."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{item.caseCode}</Badge>
                    <Badge variant="secondary">{SPECIES_LABELS[item.species]}</Badge>
                    <UrgencyBadge urgency={item.urgency} />
                    <RescueStatusBadge status={item.status} />
                  </div>
                  <p className="text-sm font-bold text-forest-900">{item.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.wardZone} &middot; Reporter: {item.reporterName} &middot;
                    Shelter: {item.assignedShelterName ?? 'Unassigned'}
                  </p>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link to={buildCitizenCaseRoute(item.id)}>Inspect Case</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export function AdminNgoVerificationPage() {
  useDocumentTitle('NGO Verification — Admin');
  const [previewDecision, setPreviewDecision] = useState<Record<string, string>>({});

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Trust & Compliance"
        title="NGO Verification Interface"
        description="Review shelter registrations, facility capacity, and Bengaluru service compliance."
      />

      <div className="space-y-3">
        {DEMO_SHELTERS.map((shelter) => (
          <Card key={shelter.id}>
            <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display text-base font-bold text-forest-900">
                    {shelter.name}
                  </p>
                  <Badge variant={shelter.verified ? 'success' : 'coral'}>
                    {shelter.verified ? 'Verified' : 'Pending Review'}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  Reg ID: {shelter.registrationId} &middot; {shelter.zone}
                </p>
                <p className="text-xs text-forest-800">{shelter.address}</p>
                {previewDecision[shelter.id] ? (
                  <p className="flex items-center gap-1 text-xs font-medium text-forest-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Preview action: {previewDecision[shelter.id]} (not persisted to DB).
                  </p>
                ) : null}
              </div>

              <div className="flex shrink-0 gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={() =>
                    setPreviewDecision((prev) => ({
                      ...prev,
                      [shelter.id]: 'Marked Ready for Verification',
                    }))
                  }
                >
                  Approve Preview
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setPreviewDecision((prev) => ({
                      ...prev,
                      [shelter.id]: 'Flagged for Document Follow-up',
                    }))
                  }
                >
                  Request Docs
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function AdminUserManagementPage() {
  useDocumentTitle('User Management — Admin');
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all');

  const users = DEMO_USERS.filter(
    (u) => roleFilter === 'all' || u.role === roleFilter
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Directory & Roles"
        title="User Management"
        description="Inspect citizen, volunteer, and NGO accounts across Bengaluru."
      />

      <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
        <span className="text-xs font-medium">Filter Role:</span>
        <Select
          aria-label="Filter users by role"
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value as 'all' | UserRole)}
          className="w-44"
        >
          <option value="all">All Roles</option>
          <option value="citizen">Citizen</option>
          <option value="volunteer">Volunteer</option>
          <option value="ngo">NGO / Shelter</option>
          <option value="admin">Admin</option>
        </Select>
      </div>

      <Card>
        <CardContent className="divide-y divide-border p-0">
          {users.map((user) => (
            <div
              key={user.id}
              className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-sm font-semibold text-forest-900">{user.name}</p>
                <p className="text-xs text-muted-foreground">
                  {user.email} &middot; {user.zone} &middot; Joined {user.joinedAt}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="uppercase">
                  {user.role}
                </Badge>
                <Badge variant={user.status === 'Active' ? 'success' : 'coral'}>
                  {user.status}
                </Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export function AdminAdoptionModerationPage() {
  useDocumentTitle('Adoption Moderation — Admin');
  const [notes, setNotes] = useState<Record<string, string>>({});

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Listing Quality"
        title="Adoption Moderation"
        description="Verify vaccination completeness and ethical listing standards before public publishing."
      />

      <div className="space-y-3">
        {DEMO_ADOPTION_MODERATION.map((item) => (
          <Card key={item.id}>
            <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <p className="text-base font-bold text-forest-900">{item.animalName}</p>
                  <Badge
                    variant={
                      item.moderationStatus === 'Approved' ? 'success' : 'coral'
                    }
                  >
                    {item.moderationStatus}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  {item.shelterName} &middot; Applicants: {item.applicantCount} &middot;
                  Submitted {item.submittedAt}
                </p>
                {notes[item.id] ? (
                  <p className="text-xs font-medium text-forest-700">
                    {notes[item.id]}
                  </p>
                ) : null}
              </div>

              <div className="flex gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={() =>
                    setNotes((prev) => ({
                      ...prev,
                      [item.id]: 'Preview moderation: Approved (not saved to DB).',
                    }))
                  }
                >
                  Approve
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setNotes((prev) => ({
                      ...prev,
                      [item.id]: 'Preview moderation: Marked Needs Medical Info (not saved to DB).',
                    }))
                  }
                >
                  Hold
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
