'use server';
/**
 * @fileOverview A caption generation AI agent.
 */
import { ai } from '@/ai/genkit';
import { MarketingIdea } from '@/lib/types';
import { z } from 'zod';
import { googleAI } from '@genkit-ai/google-genai';

const GenerateCaptionInputSchema = z.object({
  idea: z.object({
    title: z.string(),
    description: z.string(),
    hashtags: z.array(z.string()),
  }),
  platform: z.enum(['Instagram', 'LinkedIn', 'X']),
  tone: z.enum(['Friendly', 'Professional', 'Fun']),
});

const GenerateCaptionOutputSchema = z.object({
  caption: z.string().describe('The generated social media caption.'),
});

export async function generateCaption(
  idea: MarketingIdea,
  platform: 'Instagram' | 'LinkedIn' | 'X',
  tone: 'Friendly' | 'Professional' | 'Fun'
): Promise<string> {
  const result = await generateCaptionFlow({ idea, platform, tone });
  return result.caption;
}

const generateCaptionPrompt = ai.definePrompt({
  name: 'generateCaptionPrompt',
  input: { schema: GenerateCaptionInputSchema },
  output: { schema: GenerateCaptionOutputSchema },
  model: googleAI.model('gemini-1.5-flash-latest'),
  prompt: `You are a social media expert. Generate a {{platform}} caption for the following marketing idea:

Title: {{{idea.title}}}
Description: {{{idea.description}}}

The tone should be {{tone}}.

Include relevant emojis and the following hashtags: {{#each idea.hashtags}}#{{{this}}}{{/each}}.
The output should only be the caption text.
`,
});

const generateCaptionFlow = ai.defineFlow(
  {
    name: 'generateCaptionFlow',
    inputSchema: GenerateCaptionInputSchema,
    outputSchema: GenerateCaptionOutputSchema,
  },
  async (input) => {
    const { output } = await generateCaptionPrompt(input);
    return output!;
  }
);
