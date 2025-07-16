'use server';

/**
 * @fileOverview AI flow for generating placeholder text and backdated blog articles.
 *
 * - generatePlaceholderContent - A function to generate placeholder content for the website.
 * - GeneratePlaceholderContentInput - The input type for the generatePlaceholderContent function.
 * - GeneratePlaceholderContentOutput - The return type for the generatePlaceholderContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePlaceholderContentInputSchema = z.object({
  topic: z.string().describe('The topic of the placeholder content.'),
  type: z
    .enum(['blog_article', 'text'])
    .describe('The type of placeholder content to generate.'),
  length: z
    .enum(['short', 'medium', 'long'])
    .describe('The desired length of the content.'),
  backdate: z.boolean().optional().describe('If true, generate a past date for the content (only applicable to blog_article).'),
});
export type GeneratePlaceholderContentInput = z.infer<
  typeof GeneratePlaceholderContentInputSchema
>;

const GeneratePlaceholderContentOutputSchema = z.object({
  content: z.string().describe('The generated placeholder content.'),
  date: z.string().optional().describe('The generated date for the content, if applicable.'),
});
export type GeneratePlaceholderContentOutput = z.infer<
  typeof GeneratePlaceholderContentOutputSchema
>;

export async function generatePlaceholderContent(
  input: GeneratePlaceholderContentInput
): Promise<GeneratePlaceholderContentOutput> {
  return generatePlaceholderContentFlow(input);
}

const generatePlaceholderContentPrompt = ai.definePrompt({
  name: 'generatePlaceholderContentPrompt',
  input: {schema: GeneratePlaceholderContentInputSchema},
  output: {schema: GeneratePlaceholderContentOutputSchema},
  prompt: `You are an AI assistant tasked with generating placeholder content for a website.

You will generate content based on the provided topic, type, and length.

Topic: {{{topic}}}
Type: {{{type}}}
Length: {{{length}}}

{{#if backdate}}
  Also, generate a random past date for the content.
{{/if}}

Output the generated content and date (if applicable) in the following JSON format:
{
  "content": "Generated content here",
  "date": "YYYY-MM-DD" (only if backdate is true and type is blog_article)
}
`,
});

const generatePlaceholderContentFlow = ai.defineFlow(
  {
    name: 'generatePlaceholderContentFlow',
    inputSchema: GeneratePlaceholderContentInputSchema,
    outputSchema: GeneratePlaceholderContentOutputSchema,
  },
  async input => {
    const {output} = await generatePlaceholderContentPrompt(input);
    return output!;
  }
);
