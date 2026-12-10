import { Globe2, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle('About PashuRaksha');

  return (
    <div className="container space-y-8 py-8 sm:py-12">
      <PageHeader
        eyebrow="About PashuRaksha"
        title="Every Life Deserves a Second Chance."
        description="PashuRaksha is a civic animal welfare coordination platform starting in Bengaluru, India—built to replace fragmented emergency messaging with structured triage, open mapping, and shelter accountability."
      />

      <div className="grid gap-5 md:grid-cols-3">
        <Card>
          <CardHeader>
            <MapPin className="h-5 w-5 text-coral-500" />
            <CardTitle className="pt-2 text-base">Bengaluru First</CardTitle>
            <CardDescription>
              Seeded around Bengaluru BBMP zones and local NGO corridors, pairing zero-cost
              OpenStreetMap + Leaflet mapping with neighborhood volunteer dispatch.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <Globe2 className="h-5 w-5 text-forest-700" />
            <CardTitle className="pt-2 text-base">Scalable Across India</CardTitle>
            <CardDescription>
              City-agnostic spatial and shelter data models allow onboarding new municipal
              chapters and NGOs across India without architectural rewrites.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <ShieldCheck className="h-5 w-5 text-forest-700" />
            <CardTitle className="pt-2 text-base">Transparent Welfare</CardTitle>
            <CardDescription>
              Every rescue timeline, veterinary record, and NGO verification badge is
              designed for clarity and trust between citizens and shelters.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Contact &amp; Open Engineering</CardTitle>
          <CardDescription>
            Reach out for shelter partnerships, veterinary clinic onboarding, or
            civic contributor inquiries.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 text-sm sm:grid-cols-2">
          <div className="space-y-1.5">
            <p className="font-semibold text-forest-900">Coordination Desk</p>
            <p className="flex items-center gap-2 text-muted-foreground">
              <Mail className="h-4 w-4 text-coral-500" />
              hello@pashuraksha.org
            </p>
            <p className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 text-coral-500" />
              Indiranagar, Bengaluru, Karnataka 560038
            </p>
          </div>
          <div className="space-y-1.5">
            <p className="font-semibold text-forest-900">Project Repository</p>
            <a
              href="https://github.com/rzoshan46-del/PashuRaksha-Animal-Rescue-Platform"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-medium text-forest-700 underline"
            >
              github.com/rzoshan46-del/PashuRaksha-Animal-Rescue-Platform
            </a>
            <p className="text-xs text-muted-foreground">
              Phase 1 delivers the complete frontend UI/UX foundation. Phase 2 connects
              Supabase PostgreSQL, Auth, and Storage.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
