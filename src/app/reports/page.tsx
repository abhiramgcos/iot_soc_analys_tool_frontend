import { MainLayout } from '@/components/layout/main-layout';
import ReportGenerator from '@/components/reports/report-generator';

export default function ReportsPage() {
  return (
    <MainLayout pageTitle="AI Network Reports">
      <ReportGenerator />
    </MainLayout>
  );
}
