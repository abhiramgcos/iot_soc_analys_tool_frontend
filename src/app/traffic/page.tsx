import { MainLayout } from '@/components/layout/main-layout';
import { TrafficTable } from '@/components/traffic/traffic-table';
import { TrafficHeatmap } from '@/components/traffic/traffic-heatmap';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function TrafficPage() {
  return (
    <MainLayout pageTitle="Traffic Analysis">
      <Tabs defaultValue="feed">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="feed">Live Feed</TabsTrigger>
          <TabsTrigger value="heatmap">Traffic Heatmap</TabsTrigger>
        </TabsList>
        <TabsContent value="feed">
          <Card>
            <CardHeader>
              <CardTitle>Live Traffic Feed</CardTitle>
            </CardHeader>
            <CardContent>
              <TrafficTable />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="heatmap">
          <Card>
            <CardHeader>
              <CardTitle>Traffic Heatmap (Last 24 Hours)</CardTitle>
            </CardHeader>
            <CardContent>
              <TrafficHeatmap />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </MainLayout>
  );
}
