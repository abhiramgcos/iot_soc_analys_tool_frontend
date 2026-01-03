import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockAlerts } from '@/lib/data';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

const severityClasses = {
  Critical: 'border-destructive/50 bg-destructive/10 text-destructive',
  Warning: 'border-orange-400/50 bg-orange-400/10 text-orange-400',
  Info: 'border-primary/50 bg-primary/10 text-primary',
};

export function AlertsPanel() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Alerts</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockAlerts.map((alert) => (
            <div key={alert.id} className="flex items-start gap-4">
              <div
                className={cn(
                  'mt-1 flex h-2 w-2 translate-y-1 rounded-full',
                   {
                      'bg-destructive': alert.severity === 'Critical',
                      'bg-orange-400': alert.severity === 'Warning',
                      'bg-primary': alert.severity === 'Info',
                   }
                )}
              />
              <div className="grid gap-1">
                <p className={cn("font-medium", severityClasses[alert.severity])}>{alert.message}</p>
                <p className="text-sm text-muted-foreground">
                  {formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
