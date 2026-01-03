import { MainLayout } from '@/components/layout/main-layout';
import { CertificateScoreCard } from '@/components/certificates/certificate-score-card';
import { mockCertificateScores } from '@/lib/data';

export default function CertificatesPage() {
  return (
    <MainLayout pageTitle="Certificate Strength">
      <div className="flex items-center justify-center py-12">
        <CertificateScoreCard scores={mockCertificateScores} />
      </div>
    </MainLayout>
  );
}
