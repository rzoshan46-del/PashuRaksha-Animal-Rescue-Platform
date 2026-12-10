import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { AnimalSpecies, UrgencyLevel } from '@/types/rescue';
import { isNonEmpty, isValidCoordinatePair, isValidPhone } from '@/utils/validation';

interface RescueFormValues {
  species: AnimalSpecies;
  urgency: UrgencyLevel;
  wardZone: string;
  addressLabel: string;
  latitude: string;
  longitude: string;
  summary: string;
  reporterName: string;
  reporterPhone: string;
}

const INITIAL_VALUES: RescueFormValues = {
  species: 'dog',
  urgency: 'high',
  wardZone: 'East · Indiranagar',
  addressLabel: '',
  latitude: '12.9716',
  longitude: '77.5946',
  summary: '',
  reporterName: '',
  reporterPhone: '',
};

const BENGALURU_ZONES = [
  'East · Indiranagar',
  'South-East · Koramangala / HSR',
  'South · Jayanagar / JP Nagar',
  'North · Hebbal / Yelahanka',
  'Central · Shivajinagar / MG Road',
  'West · Rajajinagar / Malleshwaram',
  'Outer East · Whitefield / Mahadevapura',
];

export function RescueReportForm() {
  const [values, setValues] = useState<RescueFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof RescueFormValues, string>>>({});
  const [validatedPreview, setValidatedPreview] = useState<RescueFormValues | null>(null);

  function updateField<K extends keyof RescueFormValues>(
    field: K,
    value: RescueFormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setValidatedPreview(null);
  }

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof RescueFormValues, string>> = {};

    if (!isNonEmpty(values.addressLabel, 6)) {
      nextErrors.addressLabel =
        'Provide a clear Bengaluru street, landmark, or pin description (min 6 characters).';
    }
    if (!isValidCoordinatePair(values.latitude, values.longitude)) {
      nextErrors.latitude = 'Enter valid latitude (-90 to 90) and longitude (-180 to 180).';
    }
    if (!isNonEmpty(values.summary, 15)) {
      nextErrors.summary =
        'Describe the animal condition, mobility, and immediate hazards (min 15 characters).';
    }
    if (!isNonEmpty(values.reporterName, 2)) {
      nextErrors.reporterName = 'Enter your full name so responders can coordinate.';
    }
    if (!isValidPhone(values.reporterPhone)) {
      nextErrors.reporterPhone = 'Enter a valid 10-digit Indian mobile number.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) {
      setValidatedPreview(null);
      return;
    }
    setValidatedPreview(values);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Animal Rescue Intake Form (Bengaluru Pilot)</CardTitle>
        <CardDescription>
          All required fields are validated client-side. Database submission and
          photo uploads to Supabase Storage will be wired in Phase 2.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="rescue-species">Animal Species</Label>
              <Select
                id="rescue-species"
                value={values.species}
                onChange={(e) => updateField('species', e.target.value as AnimalSpecies)}
              >
                <option value="dog">Dog</option>
                <option value="cat">Cat</option>
                <option value="cattle">Cattle</option>
                <option value="bird">Bird</option>
                <option value="other">Other Animal</option>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="rescue-urgency">Triage Urgency</Label>
              <Select
                id="rescue-urgency"
                value={values.urgency}
                onChange={(e) => updateField('urgency', e.target.value as UrgencyLevel)}
              >
                <option value="critical">Critical — Active bleeding / traffic risk</option>
                <option value="high">High — Fracture / trapped / severe distress</option>
                <option value="moderate">Moderate — Limping / wound / dehydrated</option>
                <option value="low">Low — Non-urgent welfare check</option>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="rescue-zone">Bengaluru Zone</Label>
              <Select
                id="rescue-zone"
                value={values.wardZone}
                onChange={(e) => updateField('wardZone', e.target.value)}
              >
                {BENGALURU_ZONES.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="rescue-address">Exact Location / Landmark *</Label>
            <Input
              id="rescue-address"
              placeholder="e.g., Near Indiranagar Metro Pillar 88, CMH Road"
              value={values.addressLabel}
              onChange={(e) => updateField('addressLabel', e.target.value)}
              aria-invalid={Boolean(errors.addressLabel)}
            />
            {errors.addressLabel ? (
              <p className="flex items-center gap-1 text-xs text-destructive">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.addressLabel}
              </p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="rescue-lat">Latitude (Bengaluru default)</Label>
              <Input
                id="rescue-lat"
                value={values.latitude}
                onChange={(e) => updateField('latitude', e.target.value)}
                aria-invalid={Boolean(errors.latitude)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="rescue-lng">Longitude (Bengaluru default)</Label>
              <Input
                id="rescue-lng"
                value={values.longitude}
                onChange={(e) => updateField('longitude', e.target.value)}
                aria-invalid={Boolean(errors.latitude)}
              />
            </div>
            {errors.latitude ? (
              <p className="flex items-center gap-1 text-xs text-destructive sm:col-span-2">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.latitude}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="rescue-summary">Condition &amp; Situation Summary *</Label>
            <Textarea
              id="rescue-summary"
              placeholder="Describe visible injuries, temperament, whether the animal is stationary, and nearby hazards..."
              value={values.summary}
              onChange={(e) => updateField('summary', e.target.value)}
              aria-invalid={Boolean(errors.summary)}
            />
            {errors.summary ? (
              <p className="flex items-center gap-1 text-xs text-destructive">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.summary}
              </p>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="reporter-name">Your Name *</Label>
              <Input
                id="reporter-name"
                placeholder="Full name"
                value={values.reporterName}
                onChange={(e) => updateField('reporterName', e.target.value)}
                aria-invalid={Boolean(errors.reporterName)}
              />
              {errors.reporterName ? (
                <p className="flex items-center gap-1 text-xs text-destructive">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.reporterName}
                </p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reporter-phone">Contact Phone *</Label>
              <Input
                id="reporter-phone"
                type="tel"
                placeholder="+91 98XXXXXXXX"
                value={values.reporterPhone}
                onChange={(e) => updateField('reporterPhone', e.target.value)}
                aria-invalid={Boolean(errors.reporterPhone)}
              />
              {errors.reporterPhone ? (
                <p className="flex items-center gap-1 text-xs text-destructive">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.reporterPhone}
                </p>
              ) : null}
            </div>
          </div>

          {validatedPreview ? (
            <div
              role="status"
              className="rounded-xl border border-forest-200 bg-forest-50 p-4 text-xs text-forest-900"
            >
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="h-4 w-4 text-forest-700" />
                Client-side validation passed (Phase 1 UI Preview — Not persisted)
              </div>
              <p className="mt-1.5 leading-relaxed text-forest-800">
                Ready payload for <span className="font-semibold">{validatedPreview.species}</span>{' '}
                ({validatedPreview.urgency}) in {validatedPreview.wardZone} at{' '}
                <span className="inline-flex items-center gap-1 font-medium">
                  <MapPin className="h-3 w-3" />
                  {validatedPreview.addressLabel}
                </span>
                . Live Supabase persistence is scheduled for Phase 2.
              </p>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <Button type="submit" variant="coral" size="lg">
              Validate Rescue Report
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setValues(INITIAL_VALUES);
                setErrors({});
                setValidatedPreview(null);
              }}
            >
              Reset Form
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
