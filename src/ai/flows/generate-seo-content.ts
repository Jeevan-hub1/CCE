'use server';

/**
 * @fileOverview An SEO-optimized content generation AI agent.
 *
 * - generateSeoContent - A function that handles the SEO content generation process.
 * - GenerateSeoContentInput - The input type for the generateSeoContent function.
 * - GenerateSeoContentOutput - The return type for the generateSeoContent function.
 */

import {ai} from '@/ai/genkit';
import { addInternalLinks } from '@/ai/flows/add-internal-links';
import {z} from 'genkit';

const GenerateSeoContentInputSchema = z.object({
  topic: z.string().describe('The topic of the content to be generated.'),
  keywords: z.string().describe('Comma separated keywords to optimize the content for.'),
});
export type GenerateSeoContentInput = z.infer<typeof GenerateSeoContentInputSchema>;

const GenerateSeoContentOutputSchema = z.object({
  title: z.string().describe('The title of the SEO optimized content.'),
  content: z.string().describe('The SEO optimized content.'),
  seoScore: z.number().describe('An SEO effectiveness score (0-100) based on keyword density and other SEO best practices.'),
  keywords: z.string().describe('The keywords used for generation.'),
});
export type GenerateSeoContentOutput = z.infer<typeof GenerateSeoContentOutputSchema>;

export async function generateSeoContent(input: GenerateSeoContentInput): Promise<GenerateSeoContentOutput> {
  return generateSeoContentFlow(input);
}

const generateSeoContentPrompt = ai.definePrompt({
  name: 'generateSeoContentPrompt',
  input: {schema: GenerateSeoContentInputSchema},
  output: {schema: z.object({
    title: z.string(),
    content: z.string(),
    seoScore: z.number(),
  })},
  prompt: `You are an expert SEO content writer. Your goal is to generate high-quality, SEO-optimized content based on a given topic and keywords.

Topic: {{{topic}}}
Keywords: {{{keywords}}}

Instructions:
1.  Write a compelling and informative article on the given topic. The article should be well-structured with clear headings and subheadings.
2.  Incorporate the provided keywords naturally throughout the content. Maintain a keyword density that is effective but does not compromise readability.
3.  The content should be engaging and provide value to the reader.
4.  Provide an SEO score out of 100 with a brief explanation. The higher the score, the better optimized the content is for search engines.

Output the result in JSON format, including the title, content, and SEO score. The title should be concise and attention-grabbing. The content should be a complete article ready for publication.

Here is the generated output:`,
});

const generateSeoContentFlow = ai.defineFlow(
  {
    name: 'generateSeoContentFlow',
    inputSchema: GenerateSeoContentInputSchema,
    outputSchema: GenerateSeoContentOutputSchema,
  },
  async input => {
    const {output} = await generateSeoContentPrompt(input);

    if (!output) {
        throw new Error("Failed to generate content");
    }

    const { linkedContent } = await addInternalLinks({
        content: output.content,
        keywords: input.keywords
    });

    return {
        title: output.title,
        content: linkedContent,
        seoScore: output.seoScore,
        keywords: input.keywords
    };
  }
);
