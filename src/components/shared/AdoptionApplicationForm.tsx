import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { isNonEmpty, isValidEmail, isValidPhone } from '@/utils/validation';

interface AdoptionApplicationFormProps {
  animalName: string;
  shelterName: string;
}

interface ApplicationFields {
  applicantName: string;
  email: string;
  phone: string;
  neighbourhood: string;
  housingType: string;
  motivation: string;
  homeCheckConsent: boolean;
}

const INITIAL_APPLICATION: ApplicationFields = {
  applicantName: '',
  email: '',
  phone: '',
  neighbourhood: '',
  housingType: 'Apartment (balcony netted / pet-friendly)',
  motivation: '',
  homeCheckConsent: false,
};

export function AdoptionApplicationForm({
  animalName,
  shelterName,
}: AdoptionApplicationFormProps) {
  const [fields, setFields] = useState<ApplicationFields>(INITIAL_APPLICATION);
  const [errors, setErrors] = useState<Partial<Record<keyof ApplicationFields, string>>>({});
  const [validated, setValidated] = useState(false);

  function update<K extends keyof ApplicationFields>(key: K, val: ApplicationFields[K]) {
    setFields((prev) => ({ ...prev, [key]: val }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setValidated(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof ApplicationFields, string>> = {};

    if (!isNonEmpty(fields.applicantName, 2)) {
      nextErrors.applicantName = 'Enter your full name.';
    }
    if (!isValidEmail(fields.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!isValidPhone(fields.phone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!isNonEmpty(fields.neighbourhood, 3)) {
      nextErrors.neighbourhood = 'Specify your Bengaluru locality.';
    }
    if (!isNonEmpty(fields.motivation, 20)) {
      nextErrors.motivation =
        'Share a brief note about your household and caregiving plan (min 20 characters).';
    }
    if (!fields.homeCheckConsent) {
      nextErrors.homeCheckConsent =
        'Consent to a shelter screening & follow-up check is required.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setValidated(true);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Adoption Inquiry for {animalName}</CardTitle>
        <CardDescription>
          Reviewed by {shelterName}. Form validates all adopter criteria locally;
          submission connects to Supabase in Phase 2.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="adopt-name">Full Name *</Label>
              <Input
                id="adopt-name"
                value={fields.applicantName}
                onChange={(e) => update('applicantName', e.target.value)}
                placeholder="Your full name"
              />
              {errors.applicantName ? (
                <p className="flex items-center gap-1 text-xs text-destructive">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.applicantName}
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="adopt-email">Email *</Label>
              <Input
                id="adopt-email"
                type="email"
                value={fields.email}
                onChange={(e) => update('email', e.target.value)}
                placeholder="you@example.com"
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
              <Label htmlFor="adopt-phone">Mobile Number *</Label>
              <Input
                id="adopt-phone"
                type="tel"
                value={fields.phone}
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
              <Label htmlFor="adopt-area">Bengaluru Locality *</Label>
              <Input
                id="adopt-area"
                value={fields.neighbourhood}
                onChange={(e) => update('neighbourhood', e.target.value)}
                placeholder="e.g., HSR Layout Sector 2"
              />
              {errors.neighbourhood ? (
                <p className="flex items-center gap-1 text-xs text-destructive">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.neighbourhood}
                </p>
              ) : null}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="adopt-housing">Home Environment</Label>
            <Select
              id="adopt-housing"
              value={fields.housingType}
              onChange={(e) => update('housingType', e.target.value)}
            >
              <option>Apartment (balcony netted / pet-friendly)</option>
              <option>Independent House with Fenced Yard</option>
              <option>Shared Residence (all members consented)</option>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="adopt-motivation">Caregiving Plan &amp; Experience *</Label>
            <Textarea
              id="adopt-motivation"
              value={fields.motivation}
              onChange={(e) => update('motivation', e.target.value)}
              placeholder="Tell the shelter about daily routine, family/pets at home, and prior caregiving..."
            />
            {errors.motivation ? (
              <p className="flex items-center gap-1 text-xs text-destructive">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.motivation}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-input accent-forest-700"
                checked={fields.homeCheckConsent}
                onChange={(e) => update('homeCheckConsent', e.target.checked)}
              />
              <span>
                I consent to a shelter counselor conversation and Bengaluru home/video
                screening prior to adoption approval.
              </span>
            </label>
            {errors.homeCheckConsent ? (
              <p className="flex items-center gap-1 text-xs text-destructive">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.homeCheckConsent}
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
                Application fields validated (Phase 1 UI Preview — Not persisted)
              </p>
              <p className="mt-1 text-forest-800">
                No inquiry has been transmitted yet. Live shelter notification and
                application tracking activate in Phase 2.
              </p>
            </div>
          ) : null}

          <Button type="submit" size="lg" className="w-full sm:w-auto">
            Validate Adoption Application
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
