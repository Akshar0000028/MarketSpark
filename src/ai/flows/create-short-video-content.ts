'use server';
/**
 * @fileOverview This file defines a Genkit flow for creating short-form video content based on a marketing idea.
 *
 * - createShortVideoContent - A function that takes a marketing idea and generates a short video.
 * - CreateShortVideoContentInput - The input type for the createShortVideoContent function.
 * - CreateShortVideoContentOutput - The return type for the createShortVideoContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const CreateShortVideoContentInputSchema = z.object({
  marketingIdea: z.string().describe('The marketing idea to create a video for.'),
});
export type CreateShortVideoContentInput = z.infer<typeof CreateShortVideoContentInputSchema>;

const CreateShortVideoContentOutputSchema = z.object({
  videoDataUri: z.string().describe('The video data URI in MP4 format.'),
});
export type CreateShortVideoContentOutput = z.infer<typeof CreateShortVideoContentOutputSchema>;

export async function createShortVideoContent(input: CreateShortVideoContentInput): Promise<CreateShortVideoContentOutput> {
  return createShortVideoContentFlow(input);
}

const createShortVideoContentPrompt = ai.definePrompt({
  name: 'createShortVideoContentPrompt',
  input: {schema: CreateShortVideoContentInputSchema},
  output: {schema: CreateShortVideoContentOutputSchema},
  prompt: `Create a short, engaging video script based on the following marketing idea: {{{marketingIdea}}}. 

The video should be suitable for social media and designed to capture attention quickly.

Incorporate these elements:
- Engaging visual scene.
- Background Music.
- Brief, impactful text overlay.

Return the video data URI.`,  
});

const createShortVideoContentFlow = ai.defineFlow(
  {
    name: 'createShortVideoContentFlow',
    inputSchema: CreateShortVideoContentInputSchema,
    outputSchema: CreateShortVideoContentOutputSchema,
  },
  async input => {
    let { operation } = await ai.generate({
      model: 'googleai/veo-3.0-generate-preview',
      prompt: input.marketingIdea,
    });

    if (!operation) {
      throw new Error('Expected the model to return an operation');
    }

  // Wait until the operation completes. Note that this may take some time, maybe even up to a minute. Design the UI accordingly.
  while (!operation.done) {
    operation = await ai.checkOperation(operation);
    // Sleep for 5 seconds before checking again.
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }

  if (operation.error) {
    throw new Error('failed to generate video: ' + operation.error.message);
  }

  const video = operation.output?.message?.content.find((p) => !!p.media);
  if (!video) {
    throw new Error('Failed to find the generated video');
  }

  return { videoDataUri: video.media!.url };
  }
);
