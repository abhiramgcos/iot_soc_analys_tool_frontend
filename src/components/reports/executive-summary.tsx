import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, AlertTriangle, Info } from 'lucide-react';

interface ExecutiveSummaryProps {
  summary: {
    overallNetworkCredibilityScore: number;
    keyFindings: string[];
    recommendedActions: string[];
  };
}

export default function ExecutiveSummary({ summary }: ExecutiveSummaryProps) {
  const scoreColor =
    summary.overallNetworkCredibilityScore > 80
      ? 'text-green-400'
      : summary.overallNetworkCredibilityScore > 50
      ? 'text-yellow-400'
      : 'text-red-400';

  return (
    <Card className="frost-glass">
      <CardHeader>
        <CardTitle>Executive Summary</CardTitle>
        <div className="flex items-center gap-4">
          <CardDescription>Overall Network Credibility Score</CardDescription>
          <Badge className={`text-lg ${scoreColor}`}>{summary.overallNetworkCredibilityScore}/100</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold flex items-center gap-2 mb-2"><AlertTriangle className="h-4 w-4" />Key Findings</h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            {summary.keyFindings.map((finding, i) => <li key={i}>{finding}</li>)}
          </ul>
        </div>
        <div>
          <h4 className="font-semibold flex items-center gap-2 mb-2"><CheckCircle className="h-4 w-4" />Recommended Actions</h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            {summary.recommendedActions.map((action, i) => <li key={i}>{action}</li>)}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
