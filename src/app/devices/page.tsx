import { MainLayout } from '@/components/layout/main-layout';
import { DeviceTable } from '@/components/devices/device-table';
import { mockDevices } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DevicesPage() {
  return (
    <MainLayout pageTitle="Device Scanner">
      <Card>
        <CardHeader>
          <CardTitle>Discovered Devices</CardTitle>
        </CardHeader>
        <CardContent>
          <DeviceTable devices={mockDevices} />
        </CardContent>
      </Card>
    </MainLayout>
  );
}
