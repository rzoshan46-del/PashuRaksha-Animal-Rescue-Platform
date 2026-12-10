import { PhoneCall, ShieldAlert } from 'lucide-react';
import { DemoNoticeBanner } from '@/components/shared/DemoNoticeBanner';
import { PageHeader } from '@/components/shared/PageHeader';
import { RescueReportForm } from '@/components/shared/RescueReportForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function ReportRescuePage() {
  useDocumentTitle('Report Rescue');

  return (
    <div className="container space-y-6 py-8 sm:py-12">
      <PageHeader
        eyebrow="Emergency Intake · Bengaluru"
        title="Report an Animal in Distress"
        description="Submit accurate location details, triage urgency, and your contact information so nearby responders and partner NGOs can coordinate safely."
      />

      <DemoNoticeBanner />

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <RescueReportForm />
        </div>

        <div className="space-y-4 lg:col-span-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 text-coral-600">
                <ShieldAlert className="h-5 w-5" />
                <CardTitle className="text-base">Safety First Guidelines</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs leading-relaxed text-muted-foreground">
              <p>1. Keep a calm distance if the animal is in pain or frightened.</p>
              <p>2. Move the animal out of active traffic only if safe to do so.</p>
              <p>3. Note nearby Metro pillars, cross-roads, or shop landmarks.</p>
              <p>4. Offer clean drinking water only if the animal is conscious.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 text-forest-700">
                <PhoneCall className="h-5 w-5" />
                <CardTitle className="text-base">Civic Helplines (Reference)</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-1.5 text-xs text-muted-foreground">
              <p>BBMP Animal Husbandry Control Room: 1533 (Bengaluru civic helpline)</p>
              <p>Karnataka Emergency Response: 112</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
