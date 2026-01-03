import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Router, Server, Smartphone, Fingerprint } from 'lucide-react';

const stats = [
  { title: 'Total Devices', value: '47', icon: Router },
  { title: 'Servers', value: '5', icon: Server },
  { title: 'Mobile Devices', value: '18', icon: Smartphone },
  { title: 'Firmware Recognized', value: '85%', icon: Fingerprint },
];

export default function StatsCards() {
  return (
    <>
      {stats.map((stat, index) => (
        <Card key={index} className="frost-glass">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </>
  );
}
