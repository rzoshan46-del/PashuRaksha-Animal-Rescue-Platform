import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, HeartHandshake, ShieldCheck } from 'lucide-react';
import { DemoNoticeBanner } from '@/components/shared/DemoNoticeBanner';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ROUTES } from '@/config/navigation';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { isNonEmpty, isValidEmail, isValidPhone } from '@/utils/validation';

interface VolunteerValues {
  fullName: string;
  email: string;
  phone: string;
  zone: string;
  roleFocus: string;
  transportMode: string;
  experience: string;
}

const INITIAL_VOLUNTEER: VolunteerValues = {
  fullName: '',
  email: '',
  phone: '',
  zone: 'East · Indiranagar / Ulsoor',
  roleFocus: 'Emergency Rescue & Transport',
  transportMode: 'Two-Wheeler + Soft Carrier',
  experience: '',
};

export function VolunteerPage() {
  useDocumentTitle('Volunteer Registration');

  const [values, setValues] = useState<VolunteerValues>(INITIAL_VOLUNTEER);
  const [errors, setErrors] = useState<Partial<Record<keyof VolunteerValues, string>>>({});
  const [validated, setValidated] = useState(false);

  function update<K extends keyof VolunteerValues>(key: K, val: VolunteerValues[K]) {
    setValues((prev) => ({ ...prev, [key]: val }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setValidated(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof VolunteerValues, string>> = {};

    if (!isNonEmpty(values.fullName, 2)) {
      nextErrors.fullName = 'Enter your full name.';
    }
    if (!isValidEmail(values.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!isValidPhone(values.phone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!isNonEmpty(values.experience, 10)) {
      nextErrors.experience =
        'Briefly describe your availability or comfort handling injured animals (min 10 chars).';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setValidated(true);
    }
  }

  return (
    <div className="container space-y-6 py-8 sm:py-12">
      <PageHeader
        eyebrow="Volunteer Network · Bengaluru"
        title="Join the Rescue & Welfare Network"
        description="Volunteers power rapid on-ground triage, safe clinic transport, temporary foster care, and community sterilization awareness across Bengaluru."
        actions={
          <Button asChild variant="outline">
            <Link to={ROUTES.PORTAL_VOLUNTEER}>Preview Volunteer Portal</Link>
          </Button>
        }
      />

      <DemoNoticeBanner />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Card>
            <CardHeader>
              <CardTitle>Volunteer Registration Form</CardTitle>
              <CardDescription>
                Client-side validation active. Account creation and NGO onboarding
                sync with Supabase in Phase 2.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="vol-name">Full Name *</Label>
                    <Input
                      id="vol-name"
                      value={values.fullName}
                      onChange={(e) => update('fullName', e.target.value)}
                      placeholder="Full name"
                    />
                    {errors.fullName ? (
                      <p className="flex items-center gap-1 text-xs text-destructive">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.fullName}
                      </p>
                    ) : null}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="vol-email">Email *</Label>
                    <Input
                      id="vol-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => update('email', e.target.value)}
                      placeholder="volunteer@example.in"
                    />
                    {errors.email ? (
                      <p className="flex items-center gap-1 text-xs text-destructive">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="vol-phone">Mobile Number *</Label>
                    <Input
                      id="vol-phone"
                      type="tel"
                      value={values.phone}
                      onChange={(e) => update('phone', e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                    />
                    {errors.phone ? (
                      <p className="flex items-center gap-1 text-xs text-destructive">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.phone}
                      </p>
                    ) : null}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="vol-zone">Preferred Bengaluru Zone</Label>
                    <Select
                      id="vol-zone"
                      value={values.zone}
                      onChange={(e) => update('zone', e.target.value)}
                    >
                      <option>East · Indiranagar / Ulsoor</option>
                      <option>South-East · Koramangala / HSR</option>
                      <option>South · Jayanagar / JP Nagar</option>
                      <option>North · Hebbal / Yelahanka</option>
                      <option>West · Malleshwaram / Rajajinagar</option>
                    </Select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="vol-role">Primary Contribution</Label>
                    <Select
                      id="vol-role"
                      value={values.roleFocus}
                      onChange={(e) => update('roleFocus', e.target.value)}
                    >
                      <option>Emergency Rescue &amp; Transport</option>
                      <option>Temporary Foster Care</option>
                      <option>Community Feeding &amp; ABC Tracking</option>
                      <option>Adoption Home Checks</option>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="vol-transport">Transport Availability</Label>
                    <Select
                      id="vol-transport"
                      value={values.transportMode}
                      onChange={(e) => update('transportMode', e.target.value)}
                    >
                      <option>Two-Wheeler + Soft Carrier</option>
                      <option>Car / Four-Wheeler Crate</option>
                      <option>On-Foot / Local Neighbourhood Only</option>
                    </Select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="vol-exp">Experience &amp; Weekly Availability *</Label>
                  <Textarea
                    id="vol-exp"
                    value={values.experience}
                    onChange={(e) => update('experience', e.target.value)}
                    placeholder="Mention prior rescue/animal-handling training, preferred hours, or languages spoken..."
                  />
                  {errors.experience ? (
                    <p className="flex items-center gap-1 text-xs text-destructive">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.experience}
                    </p>
                  ) : null}
                </div>

                {validated ? (
                  <div
                    role="status"
                    className="rounded-xl border border-forest-200 bg-forest-50 p-3.5 text-xs text-forest-900"
                  >
                    <p className="flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="h-4 w-4 text-forest-700" />
                      Volunteer registration validated (Phase 1 UI Preview — Not persisted)
                    </p>
                    <p className="mt-1 text-forest-800">
                      Live volunteer onboarding and zone dispatch queues activate in
                      Phase 2 with Supabase Auth.
                    </p>
                  </div>
                ) : null}

                <Button type="submit" variant="coral" size="lg">
                  Validate Volunteer Application
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4 lg:col-span-5">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 text-forest-700">
                <ShieldCheck className="h-5 w-5" />
                <CardTitle className="text-base">Volunteer Safety &amp; Protocol</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs leading-relaxed text-muted-foreground">
              <p>
                &bull; Responders never transport aggressive or critically injured
                animals without shelter dispatch confirmation.
              </p>
              <p>
                &bull; Pre-exposure rabies vaccination guidance is provided during NGO
                onboarding.
              </p>
              <p>
                &bull; Zone-based alerts minimize travel time across Bengaluru traffic
                corridors.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 text-coral-600">
                <HeartHandshake className="h-5 w-5" />
                <CardTitle className="text-base">Already Coordinating Cases?</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 text-xs text-muted-foreground">
              <p>
                Inspect the Volunteer Portal layout to see available rescue requests,
                assigned dispatches, and availability toggles.
              </p>
              <Button asChild variant="outline" size="sm">
                <Link to={ROUTES.PORTAL_VOLUNTEER}>Open Volunteer Portal</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
