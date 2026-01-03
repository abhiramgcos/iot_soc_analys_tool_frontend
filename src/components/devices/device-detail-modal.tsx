import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { Device } from '@/lib/types';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Globe, Pencil, Scan, ShieldAlert } from 'lucide-react';
import { format } from 'date-fns';

export function DeviceDetailModal({
  device,
  isOpen,
  onClose,
}: {
  device: Device;
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[625px] frost-glass">
        <DialogHeader>
          <DialogTitle>Device Details: {device.ipAddress}</DialogTitle>
          <DialogDescription>
            Last seen: {format(new Date(device.lastSeen), 'PPpp')}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-semibold">IP Address</h4>
              <p>{device.ipAddress}</p>
            </div>
            <div>
              <h4 className="font-semibold">MAC Address</h4>
              <p>{device.macAddress}</p>
            </div>
            <div>
              <h4 className="font-semibold">Hostname</h4>
              <p>{device.deviceName}</p>
            </div>
            <div>
              <h4 className="font-semibold">Firmware</h4>
              <p>{device.firmwareVersion}</p>
            </div>
          </div>
          <Separator />
          <div>
            <h4 className="font-semibold mb-2 flex items-center gap-2"><ShieldAlert className="h-4 w-4 text-destructive" />Detected Vulnerabilities</h4>
            {device.vulnerabilities.length > 0 ? (
              <ul className="space-y-1">
                {device.vulnerabilities.map((vuln) => (
                  <li key={vuln.id} className="flex justify-between items-center">
                    <span>{vuln.name}</span>
                    <Badge variant={vuln.severity === 'Critical' || vuln.severity === 'High' ? 'destructive' : 'secondary'}>
                      {vuln.severity}
                    </Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No vulnerabilities detected.</p>
            )}
          </div>
          <Separator />
          <div>
            <h4 className="font-semibold mb-2">Network Traffic (Last Hour)</h4>
            <div className="grid grid-cols-3 gap-2 text-sm">
                <div><span className="font-medium">Bytes Sent:</span> {(device.traffic.bytesSent / 1e9).toFixed(2)} GB</div>
                <div><span className="font-medium">Packets:</span> {device.traffic.packets.toLocaleString()}</div>
                <div><span className="font-medium">Top Protocol:</span> {device.traffic.topProtocol}</div>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline"><Globe className="mr-2" /> Docker Container</Button>
          <Button variant="outline"><Pencil className="mr-2" /> Edit FW</Button>
          <Button variant="outline">View Full Traffic</Button>
          <Button><Scan className="mr-2" /> Run Scan</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
