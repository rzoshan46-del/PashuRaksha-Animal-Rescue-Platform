import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, MapPin, PawPrint, Search } from 'lucide-react';
import { AdoptionStatusBadge } from '@/components/shared/RescueBadges';
import { SPECIES_LABELS } from '@/utils/format';
import { EmptyState } from '@/components/shared/StateFeedback';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { buildAnimalProfileRoute } from '@/config/navigation';
import { DEMO_ADOPTION_LISTINGS } from '@/data/demoData';
import type { AdoptionStatus, AnimalSpecies } from '@/types/rescue';

export function AdoptionBrowser() {
  const [search, setSearch] = useState('');
  const [speciesFilter, setSpeciesFilter] = useState<'all' | AnimalSpecies>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | AdoptionStatus>('all');

  const filteredListings = useMemo(() => {
    const query = search.trim().toLowerCase();
    return DEMO_ADOPTION_LISTINGS.filter((item) => {
      const matchesSpecies =
        speciesFilter === 'all' || item.species === speciesFilter;
      const matchesStatus =
        statusFilter === 'all' || item.status === statusFilter;
      const matchesSearch =
        !query ||
        item.animalName.toLowerCase().includes(query) ||
        item.breedLabel.toLowerCase().includes(query) ||
        item.cityArea.toLowerCase().includes(query) ||
        item.shelterName.toLowerCase().includes(query);

      return matchesSpecies && matchesStatus && matchesSearch;
    });
  }, [search, speciesFilter, statusFilter]);

  return (
    <div className="space-y-6">
      <div className="grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            aria-label="Search animals by name, breed, or Bengaluru area"
            placeholder="Search name, breed, area..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>

        <Select
          aria-label="Filter by species"
          value={speciesFilter}
          onChange={(e) => setSpeciesFilter(e.target.value as 'all' | AnimalSpecies)}
        >
          <option value="all">All Species</option>
          <option value="dog">Dogs</option>
          <option value="cat">Cats</option>
          <option value="bird">Birds</option>
          <option value="other">Other</option>
        </Select>

        <Select
          aria-label="Filter by adoption status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | AdoptionStatus)}
        >
          <option value="all">All Statuses</option>
          <option value="available">Available Now</option>
          <option value="pending_review">Application in Review</option>
          <option value="adopted">Adopted</option>
        </Select>
      </div>

      {filteredListings.length === 0 ? (
        <EmptyState
          title="No matching animals found"
          description="Try clearing your species or location filter to view all demonstration adoption profiles in Bengaluru."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearch('');
                setSpeciesFilter('all');
                setStatusFilter('all');
              }}
            >
              Clear Filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredListings.map((animal) => (
            <Card key={animal.id} className="flex flex-col justify-between overflow-hidden">
              <div>
                <div
                  className={`flex h-36 items-center justify-between px-6 py-4 ${animal.accentColor}`}
                >
                  <div className="space-y-1">
                    <span className="text-xs font-semibold uppercase tracking-wider opacity-80">
                      {SPECIES_LABELS[animal.species]} &middot; {animal.gender}
                    </span>
                    <h3 className="font-display text-2xl font-bold">{animal.animalName}</h3>
                    <p className="text-xs font-medium opacity-85">{animal.breedLabel}</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-card/80 shadow-sm">
                    <PawPrint className="h-6 w-6" aria-hidden="true" />
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <AdoptionStatusBadge status={animal.status} />
                    <span className="text-xs font-medium text-muted-foreground">
                      {animal.ageLabel} &middot; {animal.size}
                    </span>
                  </div>
                  <CardTitle className="sr-only">{animal.animalName}</CardTitle>
                </CardHeader>

                <CardContent className="space-y-3 pb-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {animal.bio}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {animal.vaccinated ? (
                      <Badge variant="outline">
                        <Check className="h-3 w-3 text-forest-700" />
                        Vaccinated
                      </Badge>
                    ) : null}
                    {animal.sterilized ? (
                      <Badge variant="outline">
                        <Check className="h-3 w-3 text-forest-700" />
                        Sterilized
                      </Badge>
                    ) : null}
                  </div>
                  <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5 text-coral-500" aria-hidden="true" />
                    {animal.shelterName} &middot; {animal.cityArea}
                  </p>
                </CardContent>
              </div>

              <CardFooter className="border-t border-border/70 bg-cream-50/60 pt-4">
                <Button asChild className="w-full">
                  <Link to={buildAnimalProfileRoute(animal.id)}>
                    View Profile &amp; Apply
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
