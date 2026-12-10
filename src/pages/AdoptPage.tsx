import { AdoptionBrowser } from '@/components/shared/AdoptionBrowser';
import { DemoNoticeBanner } from '@/components/shared/DemoNoticeBanner';
import { PageHeader } from '@/components/shared/PageHeader';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function AdoptPage() {
  useDocumentTitle('Adopt an Animal');

  return (
    <div className="container space-y-6 py-8 sm:py-12">
      <PageHeader
        eyebrow="Verified Adoption Directory · Bengaluru"
        title="Find Your Companion"
        description="Browse vaccinated, sterilized animals cared for by Bengaluru partner shelters. Open any profile to review medical notes and test the adoption inquiry workflow."
      />

      <DemoNoticeBanner />

      <AdoptionBrowser />
    </div>
  );
}
