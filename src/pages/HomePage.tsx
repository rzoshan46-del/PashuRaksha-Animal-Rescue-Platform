import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  HeartHandshake,
  Mail,
  MapPin,
  PawPrint,
  PhoneCall,
  ShieldAlert,
  Stethoscope,
  Users,
} from 'lucide-react';
import { DemoNoticeBanner } from '@/components/shared/DemoNoticeBanner';
import { AdoptionStatusBadge } from '@/components/shared/RescueBadges';
import { SPECIES_LABELS } from '@/utils/format';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { buildAnimalProfileRoute, PORTAL_SHORTCUTS, ROUTES } from '@/config/navigation';
import {
  DEMO_ADOPTION_LISTINGS,
  DEMO_IMPACT_METRICS,
  DEMO_SHELTERS,
} from '@/data/demoData';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Spot & Report',
    description:
      'Citizens share exact Bengaluru landmarks, urgency level, and condition notes in under a minute.',
    icon: ShieldAlert,
  },
  {
    step: '02',
    title: 'Triage & Dispatch',
    description:
      'Nearby trained volunteers and NGO ambulances claim the case on the live OpenStreetMap queue.',
    icon: MapPin,
  },
  {
    step: '03',
    title: 'Clinical Recovery',
    description:
      'Partner shelters log trauma treatment, anti-rabies vaccination, and sterilization milestones.',
    icon: Stethoscope,
  },
  {
    step: '04',
    title: 'Verified Second Chance',
    description:
      'Stabilized animals transition to vetted adoption listings with transparent medical histories.',
    icon: HeartHandshake,
  },
] as const;

export function HomePage() {
  useDocumentTitle('Every Life Deserves a Second Chance');

  const previewAnimals = DEMO_ADOPTION_LISTINGS.slice(0, 3);

  return (
    <div className="pb-16">
      {/* Hero */}
      <section className="border-b border-border/80 bg-gradient-to-b from-cream-50 via-cream-100 to-background">
        <div className="container grid gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:items-center lg:py-20">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="success">
                <MapPin className="h-3.5 w-3.5" />
                Launching in Bengaluru, India
              </Badge>
              <Badge variant="coral">Phase 1 &middot; UI/UX Preview</Badge>
            </div>

            <h1 className="text-3xl font-extrabold leading-tight text-forest-900 sm:text-4xl lg:text-5xl">
              Every Life Deserves a Second Chance.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              PashuRaksha unites citizens, field volunteers, veterinary clinics, and
              verified animal shelters across Bengaluru into one coordinated rescue and
              adoption network—built to scale across India.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild variant="coral" size="lg">
                <Link to={ROUTES.REPORT}>
                  <ShieldAlert className="h-4 w-4" />
                  Report an Animal
                </Link>
              </Button>
              <Button asChild size="lg">
                <Link to={ROUTES.MAP}>
                  <MapPin className="h-4 w-4" />
                  Open Rescue Map
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to={ROUTES.ADOPT}>Browse Adoptables</Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="border-forest-200/80 bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">
                  Role-Based Coordination Portals
                </CardTitle>
                <CardDescription>
                  Explore every operational workflow designed for Bengaluru responders
                  and shelters.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-2.5">
                {PORTAL_SHORTCUTS.map((portal) => (
                  <Link
                    key={portal.to}
                    to={portal.to}
                    className="group flex items-center justify-between rounded-xl border border-border bg-cream-50/70 px-4 py-3 transition-colors hover:border-forest-300 hover:bg-forest-50/60"
                  >
                    <div>
                      <p className="text-sm font-semibold text-forest-900">
                        {portal.label}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {portal.description}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-forest-600 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <div className="container mt-6">
        <DemoNoticeBanner />
      </div>

      {/* How It Works */}
      <section className="container mt-12 sm:mt-16" aria-labelledby="how-it-works">
        <div className="mb-7 max-w-2xl space-y-2">
          <Badge variant="secondary">Workflow</Badge>
          <h2 id="how-it-works" className="text-2xl font-bold text-forest-900 sm:text-3xl">
            How PashuRaksha Coordinates Every Rescue
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            From an urgent street sighting in Bengaluru to verified medical care and a
            permanent home.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.step}>
                <CardHeader>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest-50 text-forest-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-xs font-bold text-coral-600">
                      STEP {item.step}
                    </span>
                  </div>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Rescue Impact (Demonstration Preview) */}
      <section className="container mt-14" aria-labelledby="impact-heading">
        <div className="rounded-2xl border border-forest-800/15 bg-forest-700 px-6 py-10 text-cream-50 sm:px-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-coral-200">
                Demonstration Pilot Scope &middot; Bengaluru
              </p>
              <h2 id="impact-heading" className="text-2xl font-bold sm:text-3xl">
                Built for Measurable Welfare Impact
              </h2>
            </div>
            <Button asChild variant="coral" size="sm">
              <Link to={ROUTES.PORTAL_ADMIN}>View Admin Analytics Preview</Link>
            </Button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DEMO_IMPACT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-cream-50/15 bg-forest-800/60 p-4"
              >
                <p className="text-xs text-cream-200">{metric.label}</p>
                <p className="mt-1 font-display text-2xl font-bold text-white">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-cream-300">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Animals for Adoption Preview */}
      <section className="container mt-14" aria-labelledby="adopt-preview">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5">
            <Badge variant="success">Adoption Preview (Sample Profiles)</Badge>
            <h2 id="adopt-preview" className="text-2xl font-bold text-forest-900 sm:text-3xl">
              Animals Ready for Loving Homes
            </h2>
          </div>
          <Button asChild variant="outline">
            <Link to={ROUTES.ADOPT}>
              View All Listings
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {previewAnimals.map((animal) => (
            <Card key={animal.id} className="flex flex-col justify-between overflow-hidden">
              <div>
                <div
                  className={`flex items-center justify-between px-6 py-5 ${animal.accentColor}`}
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider opacity-80">
                      {SPECIES_LABELS[animal.species]} &middot; {animal.ageLabel}
                    </p>
                    <h3 className="mt-0.5 font-display text-xl font-bold">
                      {animal.animalName}
                    </h3>
                  </div>
                  <PawPrint className="h-6 w-6 opacity-80" aria-hidden="true" />
                </div>
                <CardContent className="space-y-3 pt-5">
                  <AdoptionStatusBadge status={animal.status} />
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {animal.bio}
                  </p>
                  <p className="text-xs font-medium text-forest-800">
                    {animal.shelterName} &middot; {animal.cityArea}
                  </p>
                </CardContent>
              </div>
              <CardFooter className="border-t border-border/60 pt-4">
                <Button asChild variant="secondary" className="w-full">
                  <Link to={buildAnimalProfileRoute(animal.id)}>
                    Inspect Profile
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* Volunteer & NGO Shelters */}
      <section className="container mt-14 grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardHeader>
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-coral-50 text-coral-600">
              <Users className="h-5 w-5" />
            </div>
            <CardTitle>Volunteer as a First Responder</CardTitle>
            <CardDescription>
              Join neighbourhood rescue teams across Indiranagar, Koramangala,
              Jayanagar, Hebbal, and Whitefield for transport, feeding, and foster care.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-xs text-muted-foreground">
            <p className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-forest-700" />
              Flexible shift availability and Bengaluru zone preferences
            </p>
            <p className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-forest-700" />
              Direct coordination with verified partner veterinary clinics
            </p>
          </CardContent>
          <CardFooter>
            <Button asChild variant="coral" className="w-full sm:w-auto">
              <Link to={ROUTES.VOLUNTEER}>Register as a Volunteer</Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="lg:col-span-7">
          <CardHeader>
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-forest-50 text-forest-700">
              <Building2 className="h-5 w-5" />
            </div>
            <CardTitle>Bengaluru Partner Shelters &amp; NGOs (Demo Directory)</CardTitle>
            <CardDescription>
              Sample shelter organizations illustrating verification badges, intake
              capacity, and clinical specializations.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {DEMO_SHELTERS.map((shelter) => (
              <div
                key={shelter.id}
                className="flex flex-col gap-2 rounded-xl border border-border/80 bg-cream-50/70 p-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-forest-900">
                      {shelter.name}
                    </p>
                    <Badge variant={shelter.verified ? 'success' : 'coral'}>
                      {shelter.verified ? 'Verified NGO' : 'Verification Pending'}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {shelter.zone} &middot; Capacity {shelter.capacityUsed}/
                    {shelter.capacityTotal}
                  </p>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link to={ROUTES.PORTAL_NGO}>NGO Portal</Link>
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <div className="container my-14">
        <Separator />
      </div>

      {/* About & Contact */}
      <section className="container grid gap-6 md:grid-cols-2" aria-labelledby="about-contact">
        <Card>
          <CardHeader>
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-forest-50 text-forest-700">
              <ClipboardList className="h-5 w-5" />
            </div>
            <CardTitle id="about-contact">About PashuRaksha</CardTitle>
            <CardDescription>
              Designed in Bengaluru to eliminate fragmented WhatsApp rescue chains with
              structured intake, open mapping, and transparent shelter accountability.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button asChild variant="outline">
              <Link to={ROUTES.ABOUT}>Read Mission &amp; Roadmap</Link>
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-cream-200 text-forest-700">
              <PhoneCall className="h-5 w-5" />
            </div>
            <CardTitle>Contact &amp; Partnership Desk</CardTitle>
            <CardDescription>
              Are you a Bengaluru rescue collective, veterinary hospital, or civic
              volunteer group? Reach our coordination desk.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-forest-800">
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-coral-500" />
              hello@pashuraksha.org
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-coral-500" />
              Indiranagar, Bengaluru, Karnataka 560038
            </p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
