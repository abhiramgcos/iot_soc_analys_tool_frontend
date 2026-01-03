'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Router, Server, Smartphone, Printer, Camera, Laptop, ToyBrick, Network } from 'lucide-react';
import type { Device } from '@/lib/types';
import { DeviceDetailModal } from './device-detail-modal';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '../ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


const deviceTypeIcons = {
  Router: <Router className="h-4 w-4" />,
  Server: <Server className="h-4 w-4" />,
  Workstation: <Laptop className="h-4 w-4" />,
  Mobile: <Smartphone className="h-4 w-4" />,
  Printer: <Printer className="h-4 w-4" />,
  Camera: <Camera className="h-4 w-4" />,
  IoT: <ToyBrick className="h-4 w-4" />,
  Network: <Network className="h-4 w-4" />,
};

const statusBadgeVariants = {
  Active: 'default',
  Offline: 'secondary',
  Suspicious: 'destructive',
} as const;

export function DeviceTable({ devices }: { devices: Device[] }) {
  const [selectedDevice, setSelectedDevice] = React.useState<Device | null>(null);

  return (
    <>
      <div className="flex items-center gap-4 mb-4">
        <Input placeholder="Filter by IP or name..." className="max-w-sm" />
         <Select>
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by Type" />
            </SelectTrigger>
            <SelectContent>
                {Object.keys(deviceTypeIcons).map(type => (
                    <SelectItem key={type} value={type.toLowerCase()}>{type}</SelectItem>
                ))}
            </SelectContent>
        </Select>
        <Select>
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by Status" />
            </SelectTrigger>
            <SelectContent>
                {Object.keys(statusBadgeVariants).map(status => (
                     <SelectItem key={status} value={status.toLowerCase()}>{status}</SelectItem>
                ))}
            </SelectContent>
        </Select>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>IP Address</TableHead>
              <TableHead>Device Name</TableHead>
              <TableHead>MAC Address</TableHead>
              <TableHead>Device Type</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Vulns</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {devices.map((device) => (
              <TableRow key={device.id} onClick={() => setSelectedDevice(device)} className="cursor-pointer">
                <TableCell className="font-medium">{device.ipAddress}</TableCell>
                <TableCell>{device.deviceName}</TableCell>
                <TableCell>{device.macAddress}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {deviceTypeIcons[device.deviceType]}
                    {device.deviceType}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={statusBadgeVariants[device.status]}>
                    {device.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={device.vulnerabilityCount > 0 ? 'destructive' : 'outline'}>
                    {device.vulnerabilityCount}
                  </Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost" onClick={(e) => e.stopPropagation()}>
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setSelectedDevice(device)}>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Run Scan</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {selectedDevice && (
        <DeviceDetailModal
          device={selectedDevice}
          isOpen={!!selectedDevice}
          onClose={() => setSelectedDevice(null)}
        />
      )}
    </>
  );
}
