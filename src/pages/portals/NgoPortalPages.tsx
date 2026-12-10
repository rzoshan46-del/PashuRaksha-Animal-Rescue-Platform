import { useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  HeartHandshake,
  PawPrint,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { PortalStatCard } from '@/components/shared/PortalStatCard';
import {
  AdoptionStatusBadge,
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
import { Textarea } from '@/components/ui/textarea';
import {
  buildAnimalProfileRoute,
  buildCitizenCaseRoute,
} from '@/config/navigation';
import {
  DEMO_ADOPTION_LISTINGS,
  DEMO_MEDICAL_RECORDS,
  DEMO_RESCUE_CASES,
  DEMO_SHELTERS,
} from '@/data/demoData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import type { AnimalSpecies, RescueStatus } from '@/types/rescue';
import { SPECIES_LABELS } from '@/utils/format';
import { isNonEmpty, isValidEmail, isValidPhone } from '@/utils/validation';

export function NgoDashboardPage() {
  useDocumentTitle('NGO & Shelter Dashboard');
  const shelter = DEMO_SHELTERS[0];
  const occupancyPct = Math.round((shelter.capacityUsed / shelter.capacityTotal) * 100);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow={`${shelter.zone} · ${shelter.registrationId}`}
        title={shelter.name}
        description="Coordinate incoming Bengaluru rescue handoffs, shelter kennel capacity, clinical records, and adoption placements."
        actions={
          <Badge variant="success">Verified Partner NGO (Demo)</Badge>
        }
      />

      <div className="grid gap-4 sm:grid-cols-4">
        <PortalStatCard
          label="Active Rescues"
          value={DEMO_RESCUE_CASES.filter((c) => c.status !== 'closed').length}
          detail="Assigned & open queue"
          icon={ShieldAlert}
          tone="coral"
        />
        <PortalStatCard
          label="Kennel Occupancy"
          value={`${occupancyPct}%`}
          detail={`${shelter.capacityUsed} / ${shelter.capacityTotal} beds`}
          icon={Building2}
        />
        <PortalStatCard
          label="Adoption Listings"
          value={DEMO_ADOPTION_LISTINGS.length}
          detail="Published shelter profiles"
          icon={HeartHandshake}
        />
        <PortalStatCard
          label="Medical Logs"
          value={DEMO_MEDICAL_RECORDS.length}
          detail="Recent clinical entries"
          icon={Stethoscope}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Incoming Rescue Handoffs</CardTitle>
          <CardDescription>
            Cases routed to {shelter.name} and nearby Bengaluru teams.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {DEMO_RESCUE_CASES.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-3 rounded-xl border border-border bg-cream-50/70 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{item.caseCode}</Badge>
                  <UrgencyBadge urgency={item.urgency} />
                  <RescueStatusBadge status={item.status} />
                </div>
                <p className="text-sm font-semibold text-forest-900">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.addressLabel}</p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link to={buildCitizenCaseRoute(item.id)}>Open Case</Link>
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export function NgoRescueManagementPage() {
  useDocumentTitle('Rescue Case Management — NGO');
  const [statusFilter, setStatusFilter] = useState<'all' | RescueStatus>('all');

  const cases = useMemo(
    () =>
      statusFilter === 'all'
        ? DEMO_RESCUE_CASES
        : DEMO_RESCUE_CASES.filter((c) => c.status === statusFilter),
    [statusFilter]
  );

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Shelter Dispatch Desk"
        title="Rescue Case Management"
        description="Review incoming rescue alerts, assigned responders, and treatment progression."
      />

      <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
        <Label htmlFor="ngo-case-status" className="text-xs">
          Case Status:
        </Label>
        <Select
          id="ngo-case-status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | RescueStatus)}
          className="w-48"
        >
          <option value="all">All Cases</option>
          <option value="reported">Reported</option>
          <option value="dispatched">Dispatched</option>
          <option value="in_treatment">In Treatment</option>
          <option value="stabilized">Stabilized</option>
        </Select>
      </div>

      {cases.length === 0 ? (
        <EmptyState
          title="No rescue cases in this stage"
          description="Select All Cases to view every demonstration rescue record."
        />
      ) : (
        <div className="space-y-3">
          {cases.map((item) => (
            <Card key={item.id}>
              <CardContent className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">{item.caseCode}</Badge>
                    <Badge variant="secondary">{SPECIES_LABELS[item.species]}</Badge>
                    <UrgencyBadge urgency={item.urgency} />
                    <RescueStatusBadge status={item.status} />
                  </div>
                  <p className="text-base font-bold text-forest-900">{item.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.addressLabel} &middot; Responder:{' '}
                    {item.assignedVolunteerName ?? 'Unassigned'}
                  </p>
                </div>
                <Button asChild size="sm">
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

export function NgoAnimalManagementPage() {
  useDocumentTitle('Animal Management — NGO');
  const [speciesFilter, setSpeciesFilter] = useState<'all' | AnimalSpecies>('all');
  const [animalName, setAnimalName] = useState('');
  const [breed, setBreed] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [intakeValidated, setIntakeValidated] = useState(false);

  const animals = DEMO_ADOPTION_LISTINGS.filter(
    (a) => speciesFilter === 'all' || a.species === speciesFilter
  );

  function handleIntakeSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIntakeValidated(false);
    if (!isNonEmpty(animalName, 2) || !isNonEmpty(breed, 3)) {
      setError('Enter both animal name (min 2 chars) and breed/description (min 3 chars).');
      return;
    }
    setError(null);
    setIntakeValidated(true);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Shelter Registry"
        title="Animal Management"
        description="Manage animals currently in shelter care and validate new intake entries."
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Quick Shelter Intake Validation</CardTitle>
          <CardDescription>
            Validates intake fields locally; database creation connects in Phase 2.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleIntakeSubmit} noValidate className="grid gap-3 sm:grid-cols-3">
            <Input
              aria-label="Animal name"
              placeholder="Animal name (e.g., Nandi)"
              value={animalName}
              onChange={(e) => setAnimalName(e.target.value)}
            />
            <Input
              aria-label="Breed or description"
              placeholder="Breed / markings (e.g., Indie, fawn)"
              value={breed}
              onChange={(e) => setBreed(e.target.value)}
            />
            <Button type="submit">Validate Intake Entry</Button>
          </form>
          {error ? (
            <p className="mt-2 flex items-center gap-1 text-xs text-destructive">
              <AlertCircle className="h-3.5 w-3.5" />
              {error}
            </p>
          ) : null}
          {intakeValidated ? (
            <p className="mt-2 flex items-center gap-1 text-xs font-medium text-forest-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Intake record validated locally (Phase 1 preview — not saved to DB).
            </p>
          ) : null}
        </CardContent>
      </Card>

      <div className="flex items-center gap-3">
        <Label htmlFor="ngo-animal-species" className="text-xs">
          Species:
        </Label>
        <Select
          id="ngo-animal-species"
          value={speciesFilter}
          onChange={(e) => setSpeciesFilter(e.target.value as 'all' | AnimalSpecies)}
          className="w-44"
        >
          <option value="all">All Species</option>
          <option value="dog">Dogs</option>
          <option value="cat">Cats</option>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {animals.map((animal) => (
          <Card key={animal.id}>
            <CardContent className="flex items-start justify-between gap-4 p-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <PawPrint className="h-4 w-4 text-forest-700" />
                  <p className="font-display text-base font-bold text-forest-900">
                    {animal.animalName}
                  </p>
                  <AdoptionStatusBadge status={animal.status} />
                </div>
                <p className="text-xs text-muted-foreground">
                  {animal.breedLabel} &middot; {animal.ageLabel} &middot; {animal.gender}
                </p>
                <p className="text-xs text-forest-800">{animal.medicalSummary}</p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link to={buildAnimalProfileRoute(animal.id)}>Profile</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function NgoAdoptionListingsPage() {
  useDocumentTitle('Adoption Listings — NGO');

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Placement Pipeline"
        title="Shelter Adoption Listings"
        description="Manage public adoption readiness, sterilization verification, and applicant review queues."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {DEMO_ADOPTION_LISTINGS.map((animal) => (
          <Card key={animal.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <CardTitle>{animal.animalName}</CardTitle>
                <AdoptionStatusBadge status={animal.status} />
              </div>
              <CardDescription>
                {animal.breedLabel} &middot; {animal.shelterName}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-between gap-3 pt-0">
              <div className="text-xs text-muted-foreground">
                Vaccinated: {animal.vaccinated ? 'Yes' : 'No'} &middot; Sterilized:{' '}
                {animal.sterilized ? 'Yes' : 'No'}
              </div>
              <Button asChild size="sm" variant="outline">
                <Link to={buildAnimalProfileRoute(animal.id)}>Public Listing</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function NgoMedicalRecordsPage() {
  useDocumentTitle('Medical Records — NGO');
  const [animalRef, setAnimalRef] = useState('');
  const [vetName, setVetName] = useState('');
  const [procedureType, setProcedureType] = useState('Vaccination');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [validated, setValidated] = useState(false);

  function handleRecordSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidated(false);
    if (!isNonEmpty(animalRef, 2) || !isNonEmpty(vetName, 3) || !isNonEmpty(notes, 10)) {
      setError('Provide animal name/case code, attending veterinarian, and clinical notes (min 10 chars).');
      return;
    }
    setError(null);
    setValidated(true);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Veterinary Welfare"
        title="Medical Records Interface"
        description="Log vaccinations, ABC sterilization procedures, and trauma recovery notes."
      />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Log Clinical Entry (Validation Preview)</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRecordSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label htmlFor="med-animal">Animal / Case Code</Label>
                <Input
                  id="med-animal"
                  value={animalRef}
                  onChange={(e) => setAnimalRef(e.target.value)}
                  placeholder="e.g., Kaveri or PR-BLR-101"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="med-vet">Attending Veterinarian</Label>
                <Input
                  id="med-vet"
                  value={vetName}
                  onChange={(e) => setVetName(e.target.value)}
                  placeholder="Dr. Name"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="med-proc">Procedure Type</Label>
                <Select
                  id="med-proc"
                  value={procedureType}
                  onChange={(e) => setProcedureType(e.target.value)}
                >
                  <option>Vaccination</option>
                  <option>Sterilization</option>
                  <option>Trauma Care</option>
                  <option>Follow-up</option>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="med-notes">Clinical Notes</Label>
              <Textarea
                id="med-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Dosage, vitals, post-op instructions..."
              />
            </div>
            {error ? (
              <p className="flex items-center gap-1.5 text-xs text-destructive">
                <AlertCircle className="h-4 w-4" />
                {error}
              </p>
            ) : null}
            {validated ? (
              <p className="flex items-center gap-1.5 text-xs font-medium text-forest-700">
                <CheckCircle2 className="h-4 w-4" />
                Medical record entry validated locally (Phase 1 preview — not saved to DB).
              </p>
            ) : null}
            <Button type="submit">Validate Clinical Entry</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Recent Demonstration Medical Logs</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {DEMO_MEDICAL_RECORDS.map((rec) => (
            <div
              key={rec.id}
              className="rounded-xl border border-border bg-cream-50/70 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-forest-900">
                  {rec.animalName} &middot; {rec.procedureType}
                </p>
                <Badge variant={rec.status === 'Completed' ? 'success' : 'coral'}>
                  {rec.status}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-forest-800">
                {rec.vetName} &middot; {rec.recordedAt}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{rec.notes}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

export function NgoProfilePage() {
  useDocumentTitle('Organization Profile — NGO');
  const shelter = DEMO_SHELTERS[0];
  const [orgName, setOrgName] = useState(shelter.name);
  const [email, setEmail] = useState(shelter.contactEmail);
  const [phone, setPhone] = useState(shelter.contactPhone);
  const [address, setAddress] = useState(shelter.address);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaved(false);
    if (!isNonEmpty(orgName, 3) || !isValidEmail(email) || !isValidPhone(phone) || !isNonEmpty(address, 8)) {
      setError('Ensure organization name, valid email, valid phone, and full Bengaluru address are entered.');
      return;
    }
    setError(null);
    setSaved(true);
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Shelter Verification & Profile"
        title="Organization Profile"
        description="Maintain official registration metadata, helpline contacts, and Bengaluru kennel capacity."
      />

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSave} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="ngo-name">Organization Name</Label>
                <Input
                  id="ngo-name"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ngo-reg">Registration ID (Read-only)</Label>
                <Input id="ngo-reg" value={shelter.registrationId} disabled />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="ngo-email">Contact Email</Label>
                <Input
                  id="ngo-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ngo-phone">Helpline Phone</Label>
                <Input
                  id="ngo-phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="ngo-address">Shelter Address</Label>
              <Input
                id="ngo-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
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
                Organization profile validated locally (Phase 1 preview — not persisted).
              </p>
            ) : null}

            <Button type="submit">Validate Organization Profile</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
