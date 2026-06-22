'use server';
/**
 * @fileOverview A GenAI-powered tool for product designers to refine raw notes into editorial-grade storytelling copy.
 *
 * - generatePolishedCaseStudyCopy - A function that refines raw design notes into polished case study copy.
 * - GeneratePolishedCaseStudyCopyInput - The input type for the generatePolishedCaseStudyCopy function.
 * - GeneratePolishedCaseStudyCopyOutput - The return type for the generatePolishedCaseStudyCopy function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GeneratePolishedCaseStudyCopyInputSchema = z.object({
  rawNotes: z
    .string()
    .describe(
      'Raw notes and design insights provided by a product designer for refinement.'
    ),
});
export type GeneratePolishedCaseStudyCopyInput = z.infer<
  typeof GeneratePolishedCaseStudyCopyInputSchema
>;

const GeneratePolishedCaseStudyCopyOutputSchema = z.object({
  polishedCopy: z
    .string()
    .describe('Refined, editorial-grade storytelling copy for a case study.'),
});
export type GeneratePolishedCaseStudyCopyOutput = z.infer<
  typeof GeneratePolishedCaseStudyCopyOutputSchema
>;

export async function generatePolishedCaseStudyCopy(
  input: GeneratePolishedCaseStudyCopyInput
): Promise<GeneratePolishedCaseStudyCopyOutput> {
  return generatePolishedCaseStudyCopyFlow(input);
}

const polishCaseStudyPrompt = ai.definePrompt({
  name: 'polishCaseStudyPrompt',
  input: { schema: GeneratePolishedCaseStudyCopyInputSchema },
  output: { schema: GeneratePolishedCaseStudyCopyOutputSchema },
  prompt: `As an expert editorial copywriter for product design case studies, your task is to transform the following raw notes and design insights into compelling, editorial-grade storytelling copy suitable for premium design brands such as Apple, Linear, Stripe, and Google Design.

The tone should be minimal, elegant, calm, human, and premium. Focus on clear, thoughtful articulation of the product design process, highlighting the 'why' behind decisions and emphasizing the impact. Avoid any beginner statements or generic phrasing. Ensure the language is professional, engaging, and reflective of a senior product designer's perspective.

Raw Notes:
{{{rawNotes}}}`,
});

const generatePolishedCaseStudyCopyFlow = ai.defineFlow(
  {
    name: 'generatePolishedCaseStudyCopyFlow',
    inputSchema: GeneratePolishedCaseStudyCopyInputSchema,
    outputSchema: GeneratePolishedCaseStudyCopyOutputSchema,
  },
  async (input) => {
    const { output } = await polishCaseStudyPrompt(input);
    return output!;
  }
);
