'use server';

/**
 * @fileOverview A network report generation AI agent.
 *
 * - generateNetworkReport - A function that handles the network report generation process.
 * - GenerateNetworkReportInput - The input type for the generateNetworkReport function.
 * - GenerateNetworkReportOutput - The return type for the generateNetworkReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateNetworkReportInputSchema = z.object({
  networkOverview: z
    .string()
    .describe('A summary of the network, including the number of devices, traffic patterns, and security alerts.'),
  deviceDetails: z
    .string()
    .describe('Detailed information about each device on the network, including IP address, MAC address, firmware version, and vulnerability status.'),
  trafficAnalysis: z
    .string()
    .describe('An analysis of network traffic, including source and destination IPs, protocols, and detected anomalies.'),
  certificateScores: z
    .string()
    .describe('Scores for network security certificates, including TLS handshake, certificate validity, cipher strength, and key strength.'),
});
export type GenerateNetworkReportInput = z.infer<typeof GenerateNetworkReportInputSchema>;

const GenerateNetworkReportOutputSchema = z.object({
  executiveSummary: z.object({
    overallNetworkCredibilityScore: z.number().describe('A score from 0-100 representing the overall credibility of the network.'),
    keyFindings: z.array(z.string()).describe('A list of key findings from the network analysis.'),
    recommendedActions: z.array(z.string()).describe('A list of recommended actions to improve network security.'),
  }),
  trustLevels: z.array(z.object({
    category: z.string().describe('The device category (e.g., IoT, Server, Workstation).'),
    trustScore: z.number().describe('A score representing the trust level for the category.'),
  })).describe('Trust scores for different device categories.'),
  vulnerabilityBreakdown: z.array(z.object({
    severity: z.string().describe('The severity of the vulnerability (e.g., Critical, High, Medium, Low).'),
    count: z.number().describe('The number of vulnerabilities with that severity.'),
  })).describe('A breakdown of vulnerabilities by severity.'),
  unusualTrafficPatterns: z.array(z.string()).describe('A description of any unusual traffic patterns detected on the network.'),
  aiGeneratedRecommendations: z.array(z.string()).describe('AI-generated recommendations for improving network security.'),
});
export type GenerateNetworkReportOutput = z.infer<typeof GenerateNetworkReportOutputSchema>;

export async function generateNetworkReport(input: GenerateNetworkReportInput): Promise<GenerateNetworkReportOutput> {
  return generateNetworkReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateNetworkReportPrompt',
  input: {schema: GenerateNetworkReportInputSchema},
  output: {schema: GenerateNetworkReportOutputSchema},
  prompt: `You are a security expert tasked with generating a comprehensive network report.

  Analyze the following data to provide an executive summary, trust levels, vulnerability breakdown, unusual traffic patterns, and AI-generated recommendations.

  Network Overview: {{{networkOverview}}}
  Device Details: {{{deviceDetails}}}
  Traffic Analysis: {{{trafficAnalysis}}}
  Certificate Scores: {{{certificateScores}}}

  Provide the output in JSON format. Adhere to the schema descriptions when generating text. Be concise and accurate.
  `,
});

const generateNetworkReportFlow = ai.defineFlow(
  {
    name: 'generateNetworkReportFlow',
    inputSchema: GenerateNetworkReportInputSchema,
    outputSchema: GenerateNetworkReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
