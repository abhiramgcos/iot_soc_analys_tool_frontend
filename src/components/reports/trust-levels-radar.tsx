'use client';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

interface TrustLevelsRadarProps {
  data: {
    category: string;
    trustScore: number;
  }[];
}

export default function TrustLevelsRadar({ data }: TrustLevelsRadarProps) {
  const chartData = data.map(d => ({ subject: d.category, value: d.trustScore }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Trust Levels</CardTitle>
      </CardHeader>
      <CardContent className="h-64">
        <ChartContainer config={{}} className="w-full h-full">
            <ResponsiveContainer>
            <RadarChart data={chartData} margin={{ top: 20, right: 30, left: 30, bottom: 10 }}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Radar
                name="Trust Score"
                dataKey="value"
                stroke="hsl(var(--accent))"
                fill="hsl(var(--accent))"
                fillOpacity={0.6}
                />
            </RadarChart>
            </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
