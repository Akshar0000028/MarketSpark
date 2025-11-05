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
import {googleAI} from '@genkit-ai/google-genai';

const CreateShortVideoContentInputSchema = z.object({
  videoPrompt: z.string().describe('A detailed prompt for the video generation model.'),
});
export type CreateShortVideoContentInput = z.infer<typeof CreateShortVideoContentInputSchema>;

const CreateShortVideoContentOutputSchema = z.object({
  videoDataUri: z.string().describe('The video data URI in MP4 format.'),
});
export type CreateShortVideoContentOutput = z.infer<typeof CreateShortVideoContentOutputSchema>;

export async function createShortVideoContent(input: CreateShortVideoContentInput): Promise<CreateShortVideoContentOutput> {
  return createShortVideoContentFlow(input);
}

const createShortVideoContentFlow = ai.defineFlow(
  {
    name: 'createShortVideoContentFlow',
    inputSchema: CreateShortVideoContentInputSchema,
    outputSchema: CreateShortVideoContentOutputSchema,
  },
  async input => {
    let { operation } = await ai.generate({
      model: googleAI.model('veo-3.0-generate-preview'),
      prompt: input.videoPrompt,
      config: {
        durationSeconds: 5,
      }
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
  if (!video || !video.media?.url) {
    throw new Error('Failed to find the generated video');
  }

  // The video url is a signed GCP url, we need to fetch it and convert to a data URI
  const fetch = (await import('node-fetch')).default;
  const videoDownloadResponse = await fetch(
    `${video.media!.url}&key=${process.env.GEMINI_API_KEY}`
  );
  if (
    !videoDownloadResponse ||
    videoDownloadResponse.status !== 200 ||
    !videoDownloadResponse.body
  ) {
    throw new Error('Failed to fetch video');
  }

  const videoBuffer = await videoDownloadResponse.arrayBuffer();

  const base64Video = Buffer.from(videoBuffer).toString('base64');

  return { videoDataUri: `data:video/mp4;base64,${base64Video}` };
  }
);
