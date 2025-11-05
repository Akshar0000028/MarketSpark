'use server';
/**
 * @fileOverview Refines a marketing idea based on user input to tailor it for video creation.
 *
 * refineMarketingIdea - An async function to refine a marketing idea into a detailed video prompt.
 * RefineMarketingIdeaInput - The input type for refineMarketingIdea.
 * RefineMarketingIdeaOutput - The output type for refineMarketingIdea.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';

const RefineMarketingIdeaInputSchema = z.object({
  marketingIdea: z.string().describe('The initial marketing idea to refine.'),
  targetAudience: z.string().describe('The target audience for the marketing campaign.'),
  brandVoice: z.string().describe('The desired brand voice (e.g., professional, quirky, etc.).'),
  additionalInstructions: z.string().describe('Any additional instructions or preferences for refining the idea.'),
});
export type RefineMarketingIdeaInput = z.infer<typeof RefineMarketingIdeaInputSchema>;

const RefineMarketingIdeaOutputSchema = z.object({
  refinedIdea: z.string().describe('The refined marketing idea, formatted as a detailed prompt for a video generation model.'),
});
export type RefineMarketingIdeaOutput = z.infer<typeof RefineMarketingIdeaOutputSchema>;

export async function refineMarketingIdea(input: RefineMarketingIdeaInput): Promise<RefineMarketingIdeaOutput> {
  return refineMarketingIdeaFlow(input);
}

const refineMarketingIdeaPrompt = ai.definePrompt({
  name: 'refineMarketingIdeaPrompt',
  input: {schema: RefineMarketingIdeaInputSchema},
  output: {schema: RefineMarketingIdeaOutputSchema},
  model: googleAI.model('gemini-2.5-pro'),
  prompt: `You are a creative director tasked with turning a marketing concept into a detailed prompt for a video generation AI.

  Based on the following information, create a rich, descriptive prompt that outlines the scenes, style, and feeling of a short-form video. The prompt should be a single, concise paragraph.

  Initial Marketing Idea: {{{marketingIdea}}}
  Target Audience: {{{targetAudience}}}
  Brand Voice: {{{brandVoice}}}
  Additional Instructions: {{{additionalInstructions}}}

  Generate a video prompt that is cinematic, visually engaging, and tailored to the brand. For example: "A cinematic, slow-motion shot of a person hiking up a mountain at sunrise, with beautiful lens flare. The mood is inspiring and adventurous. The colors are warm and vibrant."
  
  Refined Video Prompt:`,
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
