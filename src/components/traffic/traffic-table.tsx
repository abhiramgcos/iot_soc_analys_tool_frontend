'use client';

import { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import type { TrafficLog } from '@/lib/types';
import { mockTraffic } from '@/lib/data';
import { formatDistanceToNow } from 'date-fns';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from '../ui/input';

export function TrafficTable() {
  const [traffic, setTraffic] = useState<TrafficLog[]>([]);

  useEffect(() => {
    // Simulate real-time updates
    setTraffic(mockTraffic.slice(0, 20));
    const interval = setInterval(() => {
      setTraffic(prev => {
        const newLog = { ...mockTraffic[Math.floor(Math.random() * mockTraffic.length)], id: new Date().toISOString(), timestamp: new Date().toISOString() };
        return [newLog, ...prev].slice(0, 50);
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
     <div>
        <div className="flex items-center gap-4 mb-4">
            <Input placeholder="Filter by IP..." className="max-w-sm" />
            <Select>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by Protocol" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="https">HTTPS</SelectItem>
                    <SelectItem value="tcp">TCP</SelectItem>
                    <SelectItem value="udp">UDP</SelectItem>
                    <SelectItem value="icmp">ICMP</SelectItem>
                </SelectContent>
            </Select>
        </div>
        <div className="rounded-md border h-[600px] overflow-y-auto">
        <Table>
            <TableHeader className="sticky top-0 bg-card">
            <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Source IP</TableHead>
                <TableHead>Dest IP</TableHead>
                <TableHead>Protocol</TableHead>
                <TableHead>Bytes</TableHead>
                <TableHead>Alert</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {traffic.map((log) => (
                <TableRow key={log.id}>
                <TableCell className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(log.timestamp), { addSuffix: true })}</TableCell>
                <TableCell className="font-medium">{log.sourceIp}:{log.sourcePort}</TableCell>
                <TableCell>{log.destIp}:{log.destPort}</TableCell>
                <TableCell>{log.protocol}</TableCell>
                <TableCell>{log.bytes.toLocaleString()}</TableCell>
                <TableCell>
                    {log.alert && (
                    <Badge variant="destructive">{log.alert.severity}</Badge>
                    )}
                </TableCell>
                </TableRow>
            ))}
            </TableBody>
        </Table>
        </div>
    </div>
  );
}
