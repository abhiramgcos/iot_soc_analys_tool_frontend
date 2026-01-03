'use client';

import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { mockNetworkHealth } from '@/lib/data';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '../ui/chart';

export function NetworkHealthRadar() {
  const chartConfig = {
    value: {
      label: 'Health',
      color: 'hsl(var(--primary))',
    },
  };

  return (
    <ChartContainer config={chartConfig} className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={mockNetworkHealth}>
          <ChartTooltip content={<ChartTooltipContent />} />
          <PolarGrid stroke="hsl(var(--border))" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--foreground))' }} />
          <Radar
            name="Network Health"
            dataKey="value"
            stroke="var(--color-value)"
            fill="var(--color-value)"
            fillOpacity={0.6}
          />
          <Legend />
        </RadarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
