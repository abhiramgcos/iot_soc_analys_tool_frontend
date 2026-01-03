'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { generateNetworkReport, GenerateNetworkReportInput, GenerateNetworkReportOutput } from '@/ai/flows/generate-network-report';
import { analyzeNetworkReport, AnalyzeNetworkReportOutput } from '@/ai/flows/analyze-network-report';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Wand2, BrainCircuit, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import ExecutiveSummary from '@/components/reports/executive-summary';
import TrustLevelsRadar from '@/components/reports/trust-levels-radar';
import VulnerabilityBreakdownChart from '@/components/reports/vulnerability-breakdown-chart';
import AiRecommendations from '@/components/reports/ai-recommendations';

const formSchema = z.object({
  networkOverview: z.string().min(10, "Please provide a more detailed network overview."),
  deviceDetails: z.string().min(10, "Please provide more detailed device information."),
  trafficAnalysis: z.string().min(10, "Please provide a more detailed traffic analysis."),
  certificateScores: z.string().min(10, "Please provide more detailed certificate scores."),
});

const defaultValues = {
  networkOverview: 'The network consists of 47 devices, including servers, workstations, and IoT devices. Traffic is moderate, with peaks during business hours. 3 high-severity security alerts were triggered in the last 24 hours.',
  deviceDetails: 'Device inventory includes 5 servers (Ubuntu 22.04), 22 workstations (macOS), and various IoT devices. One server is running an outdated kernel. Several IoT cameras are using default credentials.',
  trafficAnalysis: 'Unusual outbound traffic detected from 192.168.1.55 to an unknown IP in Eastern Europe. Standard HTTP/HTTPS traffic accounts for 80% of total volume. Some unencrypted MQTT traffic was observed from IoT devices.',
  certificateScores: 'Overall certificate score is 88/100. One internal server is using a self-signed certificate. All public-facing certificates are valid and use strong ciphers.'
};

export default function ReportGenerator() {
  const [report, setReport] = useState<GenerateNetworkReportOutput | null>(null);
  const [analysis, setAnalysis] = useState<AnalyzeNetworkReportOutput | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsGenerating(true);
    setReport(null);
    setAnalysis(null);
    try {
      const result = await generateNetworkReport(values);
      setReport(result);
    } catch (error) {
      console.error(error);
      toast({ title: 'Error generating report', description: 'An unexpected error occurred.', variant: 'destructive' });
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleAnalyzeReport() {
    if (!report) return;
    setIsAnalyzing(true);
    try {
      const reportText = JSON.stringify(report, null, 2);
      const result = await analyzeNetworkReport({ reportText });
      setAnalysis(result);
    } catch (error) {
       console.error(error);
       toast({ title: 'Error analyzing report', description: 'An unexpected error occurred.', variant: 'destructive' });
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle>Generate AI Network Report</CardTitle>
          <CardDescription>Fill in the details below to generate a new report.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="networkOverview" render={({ field }) => ( <FormItem><FormLabel>Network Overview</FormLabel><FormControl><Textarea {...field} rows={4} /></FormControl><FormMessage /></FormItem> )} />
              <FormField control={form.control} name="deviceDetails" render={({ field }) => ( <FormItem><FormLabel>Device Details</FormLabel><FormControl><Textarea {...field} rows={4} /></FormControl><FormMessage /></FormItem> )} />
              <FormField control={form.control} name="trafficAnalysis" render={({ field }) => ( <FormItem><FormLabel>Traffic Analysis</FormLabel><FormControl><Textarea {...field} rows={4} /></FormControl><FormMessage /></FormItem> )} />
              <FormField control={form.control} name="certificateScores" render={({ field }) => ( <FormItem><FormLabel>Certificate Scores</FormLabel><FormControl><Textarea {...field} rows={4} /></FormControl><FormMessage /></FormItem> )} />
              <Button type="submit" disabled={isGenerating}>
                {isGenerating ? <Loader2 className="animate-spin mr-2" /> : <Wand2 className="mr-2" />}
                Generate Report
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="space-y-8">
        {isGenerating && (
          <div className="flex flex-col items-center justify-center h-full space-y-4 text-center">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
            <h3 className="text-2xl font-semibold">Generating Report...</h3>
            <p className="text-muted-foreground">The AI is analyzing your network data. This might take a moment.</p>
          </div>
        )}
        {report && (
          <>
            <ExecutiveSummary summary={report.executiveSummary} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TrustLevelsRadar data={report.trustLevels} />
              <VulnerabilityBreakdownChart data={report.vulnerabilityBreakdown} />
            </div>

            <AiRecommendations recommendations={report.aiGeneratedRecommendations} />
            
            <Card>
              <CardHeader>
                <CardTitle>Analysis & Next Steps</CardTitle>
                <CardDescription>Let AI suggest which tools to use based on this report.</CardDescription>
              </CardHeader>
              <CardContent>
                {!analysis && (
                  <Button onClick={handleAnalyzeReport} disabled={isAnalyzing}>
                    {isAnalyzing ? <Loader2 className="animate-spin mr-2" /> : <BrainCircuit className="mr-2" />}
                    Analyze Report
                  </Button>
                )}
                {isAnalyzing && (
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Loader2 className="animate-spin" />
                    <span>Analyzing...</span>
                  </div>
                )}
                {analysis && (
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold">Suggested Tools:</h4>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {analysis.suggestedTools.map(tool => <Badge key={tool} variant="secondary">{tool}</Badge>)}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold">Reasoning:</h4>
                      <p className="text-sm text-muted-foreground mt-1">{analysis.reasoning}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
