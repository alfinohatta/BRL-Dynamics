'use server';

/**
 * @fileOverview AI-powered content generation for website sections.
 *
 * - generateSectionContent - Generates unique content for a given website section.
 * - GenerateSectionContentInput - The input type for the generateSectionContent function.
 * - GenerateSectionContentOutput - The return type for the generateSectionContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSectionContentInputSchema = z.object({
  sectionName: z.string().describe('The name of the website section to generate content for (e.g., Home, About, Services).'),
  topicDetails: z.string().optional().describe('Additional details about the specific topic or focus of the section content.'),
});
export type GenerateSectionContentInput = z.infer<typeof GenerateSectionContentInputSchema>;

const GenerateSectionContentOutputSchema = z.object({
  content: z.string().describe('The generated content for the specified website section.'),
});
export type GenerateSectionContentOutput = z.infer<typeof GenerateSectionContentOutputSchema>;

export async function generateSectionContent(input: GenerateSectionContentInput): Promise<GenerateSectionContentOutput> {
  return generateSectionContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSectionContentPrompt',
  input: {schema: GenerateSectionContentInputSchema},
  output: {schema: GenerateSectionContentOutputSchema},
  prompt: `You are a content creation expert for BRL Dynamics, a cutting-edge 3D interactive website. Your goal is to generate engaging and informative content for various sections of the website.

  The current section is: {{{sectionName}}}
  Topic details: {{{topicDetails}}}

  Please generate unique and relevant content for this section, optimized for user engagement and clarity. Ensure the content reflects BRL Dynamics' innovative approach to digital finance and its use of 3D realistic motion animations.
`,
});

const generateSectionContentFlow = ai.defineFlow(
  {
    name: 'generateSectionContentFlow',
    inputSchema: GenerateSectionContentInputSchema,
    outputSchema: GenerateSectionContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
