'use server';

/**
 * @fileOverview An AI agent for adding internal links to content.
 *
 * - addInternalLinks - A function that handles adding internal links to content.
 * - AddInternalLinksInput - The input type for the addInternalLinks function.
 * - AddInternalLinksOutput - The return type for the addInternalLinks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AddInternalLinksInputSchema = z.object({
  content: z.string().describe('The content to add internal links to.'),
  keywords: z.string().describe('Comma separated keywords to use for internal linking. These will be used as anchor text. The links should be created for a fictional blog, so the URLs can be placeholders (e.g., /blog/keyword-slug).'),
});
export type AddInternalLinksInput = z.infer<typeof AddInternalLinksInputSchema>;

const AddInternalLinksOutputSchema = z.object({
  linkedContent: z.string().describe('The content with internal links added in markdown format.'),
});
export type AddInternalLinksOutput = z.infer<typeof AddInternalLinksOutputSchema>;


export async function addInternalLinks(input: AddInternalLinksInput): Promise<AddInternalLinksOutput> {
    return addInternalLinksFlow(input);
}


const prompt = ai.definePrompt({
    name: 'addInternalLinksPrompt',
    input: {schema: AddInternalLinksInputSchema},
    output: {schema: AddInternalLinksOutputSchema},
    prompt: `You are an SEO expert specializing in internal linking. Your task is to add internal links to the provided content.

    Content:
    {{{content}}}
    
    Keywords for linking:
    {{{keywords}}}
    
    Instructions:
    1.  Read through the content and identify natural opportunities to insert internal links using the provided keywords as anchor text.
    2.  For each keyword, create a plausible-looking blog post URL slug (e.g., 'solar power' becomes '/blog/solar-power').
    3.  Insert the links in markdown format, like [anchor text](/blog/slug).
    4.  Do not over-saturate the content with links. Aim for a natural integration.
    5.  Return the modified content with the links included.
    
    Format the output as a JSON object with a single key "linkedContent".`,
});


const addInternalLinksFlow = ai.defineFlow(
    {
        name: 'addInternalLinksFlow',
        inputSchema: AddInternalLinksInputSchema,
        outputSchema: AddInternalLinksOutputSchema,
    },
    async (input) => {
        const {output} = await prompt(input);
        return output!;
    }
);
