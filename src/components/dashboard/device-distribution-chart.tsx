'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { mockDeviceDistribution } from '@/lib/data';
import { ChartTooltipContent } from '@/components/ui/chart';

export function DeviceDistributionChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Tooltip content={<ChartTooltipContent hideLabel />} />
        <Pie
          data={mockDeviceDistribution}
          dataKey="value"
          nameKey="name"
          innerRadius="60%"
          outerRadius="80%"
          paddingAngle={5}
          cornerRadius={5}
        >
          {mockDeviceDistribution.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
