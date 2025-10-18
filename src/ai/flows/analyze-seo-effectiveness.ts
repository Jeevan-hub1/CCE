// This file is machine-generated - edit at your own risk!

'use server';

/**
 * @fileOverview Analyzes the SEO effectiveness of the generated content.
 *
 * - analyzeSeoEffectiveness - A function that handles the SEO effectiveness analysis process.
 * - AnalyzeSeoEffectivenessInput - The input type for the analyzeSeoEffectiveness function.
 * - AnalyzeSeoEffectivenessOutput - The return type for the analyzeSeoEffectiveness function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSeoEffectivenessInputSchema = z.object({
  content: z.string().describe('The content to analyze for SEO effectiveness.'),
  keywords: z.string().describe('The target keywords for the content.'),
});
export type AnalyzeSeoEffectivenessInput = z.infer<
  typeof AnalyzeSeoEffectivenessInputSchema
>;

const AnalyzeSeoEffectivenessOutputSchema = z.object({
  seoScore: z.number().describe('A score indicating the SEO effectiveness of the content (0-100).'),
  keywordDensity: z
    .number()
    .describe('The density of the target keywords in the content (percentage).'),
  suggestions: z.array(z.string()).describe('Suggestions for improving the SEO effectiveness.'),
});
export type AnalyzeSeoEffectivenessOutput = z.infer<
  typeof AnalyzeSeoEffectivenessOutputSchema
>;

export async function analyzeSeoEffectiveness(
  input: AnalyzeSeoEffectivenessInput
): Promise<AnalyzeSeoEffectivenessOutput> {
  return analyzeSeoEffectivenessFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSeoEffectivenessPrompt',
  input: {schema: AnalyzeSeoEffectivenessInputSchema},
  output: {schema: AnalyzeSeoEffectivenessOutputSchema},
  prompt: `You are an SEO expert analyzing the effectiveness of content for specific keywords.

Analyze the following content for its SEO effectiveness, considering the target keywords.

Content: {{{content}}}

Target Keywords: {{{keywords}}}

Provide an SEO score (0-100), the keyword density (percentage), and suggestions for improvement.

Format your output as a JSON object matching the schema.`,
});

const analyzeSeoEffectivenessFlow = ai.defineFlow(
  {
    name: 'analyzeSeoEffectivenessFlow',
    inputSchema: AnalyzeSeoEffectivenessInputSchema,
    outputSchema: AnalyzeSeoEffectivenessOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
