'use server';

/**
 * @fileOverview An AI agent that analyzes a network report and suggests relevant NetWatch AI tools.
 *
 * - analyzeNetworkReport - A function that analyzes the network report and suggests NetWatch AI tools.
 * - AnalyzeNetworkReportInput - The input type for the analyzeNetworkReport function.
 * - AnalyzeNetworkReportOutput - The return type for the analyzeNetworkReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeNetworkReportInputSchema = z.object({
  reportText: z
    .string()
    .describe('The text content of the network report to be analyzed.'),
});
export type AnalyzeNetworkReportInput = z.infer<typeof AnalyzeNetworkReportInputSchema>;

const AnalyzeNetworkReportOutputSchema = z.object({
  suggestedTools: z
    .array(z.string())
    .describe(
      'An array of suggested NetWatch AI tools based on the analysis of the network report.'
    ),
  reasoning: z
    .string()
    .describe(
      'The reasoning behind the tool suggestions, explaining why each tool is recommended based on the report content.'
    ),
});
export type AnalyzeNetworkReportOutput = z.infer<typeof AnalyzeNetworkReportOutputSchema>;

export async function analyzeNetworkReport(input: AnalyzeNetworkReportInput): Promise<AnalyzeNetworkReportOutput> {
  return analyzeNetworkReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeNetworkReportPrompt',
  input: {schema: AnalyzeNetworkReportInputSchema},
  output: {schema: AnalyzeNetworkReportOutputSchema},
  prompt: `You are a security analyst using the NetWatch AI suite. Analyze the following network report and determine which NetWatch AI tools would be most helpful in addressing the issues identified in the report. Explain your reasoning for each suggested tool.

NetWatch AI Tools:
- Device Discovery and Management: Scans and identifies devices on the network.
- Traffic Analysis: Captures and analyzes network traffic in real-time.
- Certificate Strength Generator: Analyzes and scores the strength of network security certificates.

Network Report:
{{{reportText}}}

Format your response as follows:

Suggested Tools: [Tool 1], [Tool 2], ...
Reasoning: [Reasoning for Tool 1], [Reasoning for Tool 2], ...`,
});

const analyzeNetworkReportFlow = ai.defineFlow(
  {
    name: 'analyzeNetworkReportFlow',
    inputSchema: AnalyzeNetworkReportInputSchema,
    outputSchema: AnalyzeNetworkReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
