import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MapPin, ShieldCheck, Stethoscope } from 'lucide-react';
import { AdoptionApplicationForm } from '@/components/shared/AdoptionApplicationForm';
import { DemoNoticeBanner } from '@/components/shared/DemoNoticeBanner';
import { AdoptionStatusBadge } from '@/components/shared/RescueBadges';
import { SPECIES_LABELS } from '@/utils/format';
import { EmptyState } from '@/components/shared/StateFeedback';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ROUTES } from '@/config/navigation';
import { DEMO_ADOPTION_LISTINGS } from '@/data/demoData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function AnimalProfilePage() {
  const { id } = useParams<{ id: string }>();
  const animal = DEMO_ADOPTION_LISTINGS.find((item) => item.id === id);

  useDocumentTitle(animal ? `${animal.animalName} — Adoption Profile` : 'Animal Not Found');

  if (!animal) {
    return (
      <div className="container py-12">
        <EmptyState
          title="Animal profile not found"
          description="The requested adoption listing is not in the current Phase 1 demonstration catalog."
          action={
            <Button asChild>
              <Link to={ROUTES.ADOPT}>Back to Adoption Directory</Link>
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div className="container space-y-6 py-8 sm:py-12">
      <Button asChild variant="ghost" size="sm">
        <Link to={ROUTES.ADOPT}>
          <ArrowLeft className="h-4 w-4" />
          Back to Adoptables
        </Link>
      </Button>

      <DemoNoticeBanner />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <Card className="overflow-hidden">
            <div className={`px-6 py-8 ${animal.accentColor}`}>
              <p className="text-xs font-semibold uppercase tracking-wider opacity-80">
                {SPECIES_LABELS[animal.species]} &middot; {animal.breedLabel}
              </p>
              <h1 className="mt-1 font-display text-3xl font-bold">
                {animal.animalName}
              </h1>
              <p className="mt-2 text-sm opacity-90">
                {animal.ageLabel} &middot; {animal.gender} &middot; {animal.size}
              </p>
            </div>
            <CardContent className="space-y-4 pt-6">
              <div className="flex flex-wrap items-center gap-2">
                <AdoptionStatusBadge status={animal.status} />
                {animal.vaccinated ? (
                  <Badge variant="outline">
                    <CheckCircle2 className="h-3 w-3 text-forest-700" />
                    Vaccinated
                  </Badge>
                ) : null}
                {animal.sterilized ? (
                  <Badge variant="outline">
                    <CheckCircle2 className="h-3 w-3 text-forest-700" />
                    Sterilized
                  </Badge>
                ) : null}
                {animal.microchipped ? (
                  <Badge variant="outline">Microchipped</Badge>
                ) : null}
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {animal.bio}
              </p>

              <div className="rounded-xl border border-border bg-cream-50 p-4 space-y-2">
                <p className="flex items-center gap-2 text-xs font-semibold text-forest-900">
                  <Stethoscope className="h-4 w-4 text-forest-700" />
                  Medical &amp; Vaccination Summary
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {animal.medicalSummary}
                </p>
              </div>

              <div className="rounded-xl border border-border bg-cream-50 p-4 space-y-1.5 text-xs">
                <p className="flex items-center gap-2 font-semibold text-forest-900">
                  <ShieldCheck className="h-4 w-4 text-forest-700" />
                  Care Shelter: {animal.shelterName}
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-coral-500" />
                  {animal.cityArea}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Household Compatibility</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg border border-border bg-cream-50 p-3">
                <p className="text-muted-foreground">With Children</p>
                <p className="mt-1 font-semibold text-forest-900">
                  {animal.goodWithKids ? 'Comfortable' : 'Adult Household Preferred'}
                </p>
              </div>
              <div className="rounded-lg border border-border bg-cream-50 p-3">
                <p className="text-muted-foreground">With Other Pets</p>
                <p className="mt-1 font-semibold text-forest-900">
                  {animal.goodWithPets ? 'Friendly' : 'Best as Solo Pet'}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-7">
          <AdoptionApplicationForm
            animalName={animal.animalName}
            shelterName={animal.shelterName}
          />
        </div>
      </div>
    </div>
  );
}
