import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';
import { Button } from '../ui/button';

interface AiRecommendationsProps {
  recommendations: string[];
}

export default function AiRecommendations({ recommendations }: AiRecommendationsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><Lightbulb className="text-primary" />AI-Generated Recommendations</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {recommendations.map((rec, i) => (
            <li key={i} className="flex items-start justify-between gap-4 p-3 rounded-lg bg-secondary">
              <p className="text-sm">{rec}</p>
              <Button size="sm" variant="ghost" onClick={() => navigator.clipboard.writeText(rec)}>Copy</Button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
