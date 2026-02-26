'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating AI-powered marketing insights or taglines.
 *
 * - aiMarketingInsightGenerator - A function that generates marketing insights based on keywords.
 * - AiMarketingInsightGeneratorInput - The input type for the aiMarketingInsightGenerator function.
 * - AiMarketingInsightGeneratorOutput - The return type for the aiMarketingInsightGenerator function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiMarketingInsightGeneratorInputSchema = z.object({
  keywords: z
    .string()
    .describe(
      'A comma-separated list of keywords related to tourism or marketing, e.g., "sustainable tourism, digital marketing, brand strategy".'
    ),
});
export type AiMarketingInsightGeneratorInput = z.infer<
  typeof AiMarketingInsightGeneratorInputSchema
>;

const AiMarketingInsightGeneratorOutputSchema = z.object({
  insight: z
    .string()
    .describe('A concise, AI-generated insight or strategic tagline.'),
});
export type AiMarketingInsightGeneratorOutput = z.infer<
  typeof AiMarketingInsightGeneratorOutputSchema
>;

export async function aiMarketingInsightGenerator(
  input: AiMarketingInsightGeneratorInput
): Promise<AiMarketingInsightGeneratorOutput> {
  return aiMarketingInsightGeneratorFlow(input);
}

const aiMarketingInsightPrompt = ai.definePrompt({
  name: 'aiMarketingInsightPrompt',
  input: { schema: AiMarketingInsightGeneratorInputSchema },
  output: { schema: AiMarketingInsightGeneratorOutputSchema },
  prompt: `You are an expert in tourism and marketing strategy. Your task is to generate a concise, AI-powered insight or a strategic tagline based on the provided keywords.

The insight or tagline should demonstrate a forward-thinking approach and a deep understanding of modern marketing principles within the tourism sector.

Keywords: {{{keywords}}}`,
});

const aiMarketingInsightGeneratorFlow = ai.defineFlow(
  {
    name: 'aiMarketingInsightGeneratorFlow',
    inputSchema: AiMarketingInsightGeneratorInputSchema,
    outputSchema: AiMarketingInsightGeneratorOutputSchema,
  },
  async (input) => {
    const { output } = await aiMarketingInsightPrompt(input);
    return output!;
  }
);
