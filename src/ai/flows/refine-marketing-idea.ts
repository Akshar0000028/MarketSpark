'use server';
/**
 * @fileOverview Refines a marketing idea based on user input to tailor it for video creation.
 *
 * refineMarketingIdea - An async function to refine a marketing idea.
 * RefineMarketingIdeaInput - The input type for refineMarketingIdea.
 * RefineMarketingIdeaOutput - The output type for refineMarketingIdea.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineMarketingIdeaInputSchema = z.object({
  marketingIdea: z.string().describe('The initial marketing idea to refine.'),
  targetAudience: z.string().describe('The target audience for the marketing campaign.'),
  brandVoice: z.string().describe('The desired brand voice (e.g., professional, quirky, etc.).'),
  additionalInstructions: z.string().describe('Any additional instructions or preferences for refining the idea.'),
});
export type RefineMarketingIdeaInput = z.infer<typeof RefineMarketingIdeaInputSchema>;

const RefineMarketingIdeaOutputSchema = z.object({
  refinedIdea: z.string().describe('The refined marketing idea, ready for video creation.'),
});
export type RefineMarketingIdeaOutput = z.infer<typeof RefineMarketingIdeaOutputSchema>;

export async function refineMarketingIdea(input: RefineMarketingIdeaInput): Promise<RefineMarketingIdeaOutput> {
  return refineMarketingIdeaFlow(input);
}

const refineMarketingIdeaPrompt = ai.definePrompt({
  name: 'refineMarketingIdeaPrompt',
  input: {schema: RefineMarketingIdeaInputSchema},
  output: {schema: RefineMarketingIdeaOutputSchema},
  prompt: `You are a marketing expert tasked with refining marketing ideas for video content.

  Based on the following information, refine the marketing idea to be more specific, actionable, and suitable for a short-form video.

  Initial Marketing Idea: {{{marketingIdea}}}
  Target Audience: {{{targetAudience}}}
  Brand Voice: {{{brandVoice}}}
  Additional Instructions: {{{additionalInstructions}}}

  Refined Marketing Idea:`,
});

const refineMarketingIdeaFlow = ai.defineFlow(
  {
    name: 'refineMarketingIdeaFlow',
    inputSchema: RefineMarketingIdeaInputSchema,
    outputSchema: RefineMarketingIdeaOutputSchema,
  },
  async input => {
    const {output} = await refineMarketingIdeaPrompt(input);
    return output!;
  }
);
