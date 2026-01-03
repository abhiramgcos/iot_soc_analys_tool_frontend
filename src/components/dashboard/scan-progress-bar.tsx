'use client';

import { useState, useEffect } from 'react';
import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts';

export function ScanProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 5));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const data = [{ name: 'scan', value: progress, fill: 'hsl(var(--primary))' }];

  return (
    <div className="relative w-48 h-48">
      <div className="absolute inset-0 animate-ping rounded-full border-2 border-primary/50"></div>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          innerRadius="70%"
          outerRadius="90%"
          data={data}
          startAngle={90}
          endAngle={-270}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar background dataKey="value" cornerRadius={10} angleAxisId={0} />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-3xl font-bold text-primary">{progress}%</div>
        <div className="text-sm text-muted-foreground">Found 47 devices</div>
      </div>
    </div>
  );
}
