'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting background music for a video.
 *
 * - suggestBackgroundMusic - A function that takes a video prompt and suggests background music.
 * - SuggestBackgroundMusicInput - The input type for the suggestBackgroundMusic function.
 * - SuggestBackgroundMusicOutput - The return type for the suggestBackgroundMusic function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

const SuggestBackgroundMusicInputSchema = z.object({
  videoPrompt: z
    .string()
    .describe('A detailed prompt used for video generation.'),
});
export type SuggestBackgroundMusicInput = z.infer<
  typeof SuggestBackgroundMusicInputSchema
>;

const SuggestBackgroundMusicOutputSchema = z.object({
  musicSuggestion: z
    .string()
    .describe('A suggestion for background music for the video.'),
});
export type SuggestBackgroundMusicOutput = z.infer<
  typeof SuggestBackgroundMusicOutputSchema
>;

export async function suggestBackgroundMusic(
  input: SuggestBackgroundMusicInput
): Promise<SuggestBackgroundMusicOutput> {
  return suggestBackgroundMusicFlow(input);
}

const suggestBackgroundMusicPrompt = ai.definePrompt({
  name: 'suggestBackgroundMusicPrompt',
  input: { schema: SuggestBackgroundMusicInputSchema },
  output: { schema: SuggestBackgroundMusicOutputSchema },
  model: googleAI.model('gemini-2.5-pro'),
  prompt: `You are a music supervisor for a marketing agency. Based on the following video prompt, suggest a genre or style of background music that would fit the mood and tone of the video. Keep the suggestion to a short, single sentence.

Video Prompt: {{{videoPrompt}}}

Music Suggestion:`,
});

const suggestBackgroundMusicFlow = ai.defineFlow(
  {
    name: 'suggestBackgroundMusicFlow',
    inputSchema: SuggestBackgroundMusicInputSchema,
    outputSchema: SuggestBackgroundMusicOutputSchema,
  },
  async (input) => {
    const { output } = await suggestBackgroundMusicPrompt(input);
    return output!;
  }
);
