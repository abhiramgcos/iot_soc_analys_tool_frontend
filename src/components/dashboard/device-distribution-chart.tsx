'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import { mockDeviceDistribution } from '@/lib/data';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

export function DeviceDistributionChart() {
    const chartConfig = {
    devices: {
      label: 'Devices',
    },
  };

  for (const item of mockDeviceDistribution) {
    chartConfig[item.name.toLowerCase() as keyof typeof chartConfig] = {
      label: item.name,
      color: item.fill,
    };
  }
  return (
    <ChartContainer config={chartConfig} className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent hideLabel />} />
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
    </ChartContainer>
  );
}
