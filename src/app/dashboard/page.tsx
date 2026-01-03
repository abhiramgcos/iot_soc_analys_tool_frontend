import { MainLayout } from '@/components/layout/main-layout';
import StatsCards from '@/components/dashboard/stats-cards';
import { ScanProgressBar } from '@/components/dashboard/scan-progress-bar';
import { NetworkHealthRadar } from '@/components/dashboard/network-health-radar';
import { DeviceDistributionChart } from '@/components/dashboard/device-distribution-chart';
import { AlertsPanel } from '@/components/dashboard/alerts-panel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ClientOnly } from '@/components/ui/client-only';

export default function DashboardPage() {
  return (
    <MainLayout pageTitle="Dashboard">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCards />
      </div>
      <div className="grid gap-4 mt-4 grid-cols-1 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Network Health</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px]">
            <NetworkHealthRadar />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Device Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-[350px]">
            <DeviceDistributionChart />
          </CardContent>
        </Card>
      </div>
       <div className="grid gap-4 mt-4 grid-cols-1 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Network Scan</CardTitle>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center">
            <ClientOnly>
              <ScanProgressBar />
            </ClientOnly>
          </CardContent>
        </Card>
        <div className="lg:col-span-3">
            <AlertsPanel />
        </div>
      </div>
    </MainLayout>
  );
}
