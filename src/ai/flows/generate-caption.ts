'use server';

/**
 * @fileOverview Generates social media captions.
 *
 * - generateCaption - A function that generates a caption for a given platform and tone.
 * - GenerateCaptionInput - The input type for the generateCaption function.
 * - GenerateCaptionOutput - The return type for the generateCaption function.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { z } from 'genkit';

const GenerateCaptionInputSchema = z.object({
  marketingIdea: z.string().describe('The core marketing idea or topic for the post.'),
  platform: z.enum(['Instagram', 'LinkedIn', 'Twitter (X)']).describe('The social media platform for the caption.'),
  tone: z.enum(['Friendly', 'Professional', 'Fun']).describe('The desired tone of the caption.'),
});
export type GenerateCaptionInput = z.infer<typeof GenerateCaptionInputSchema>;

const GenerateCaptionOutputSchema = z.object({
  caption: z.string().describe('The generated social media caption, complete with emojis and relevant hashtags.'),
});
export type GenerateCaptionOutput = z.infer<typeof GenerateCaptionOutputSchema>;

export async function generateCaption(input: GenerateCaptionInput): Promise<GenerateCaptionOutput> {
  return generateCaptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCaptionPrompt',
  input: { schema: GenerateCaptionInputSchema },
  output: { schema: GenerateCaptionOutputSchema },
  model: googleAI.model('gemini-2.5-pro'),
  prompt: `You are an expert social media manager. Your task is to write a compelling social media caption.

  **Instructions:**
  1.  Generate a caption for the **{{{platform}}}** platform.
  2.  The caption must be based on the following marketing idea: **{{{marketingIdea}}}**.
  3.  Adopt a **{{{tone}}}** tone.
  4.  Include relevant emojis and 3-5 strategic hashtags.
  5.  The output must be only the caption text.

  **Marketing Idea:** {{{marketingIdea}}}
  **Platform:** {{{platform}}}
  **Tone:** {{{tone}}}

  **Generated Caption:**
  `,
});

const generateCaptionFlow = ai.defineFlow(
  {
    name: 'generateCaptionFlow',
    inputSchema: GenerateCaptionInputSchema,
    outputSchema: GenerateCaptionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
