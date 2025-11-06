'use server';

/**
 * @fileOverview Generates ad copy and promotional emails.
 *
 * - generateAdCopy - A function that generates Google Ad headlines, copy, and a promotional email.
 * - GenerateAdCopyInput - The input type for the generateAdCopy function.
 * - GenerateAdCopyOutput - The return type for the generateAdCopy function.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { z } from 'genkit';

const GenerateAdCopyInputSchema = z.object({
  marketingIdea: z.string().describe('The core marketing idea to generate ad copy for.'),
  tone: z.enum(['Persuasive', 'Informative', 'Humorous']).describe('The desired tone for the ad copy and email.'),
});
export type GenerateAdCopyInput = z.infer<typeof GenerateAdCopyInputSchema>;

const GenerateAdCopyOutputSchema = z.object({
  googleAd: z.object({
    headline: z.string().describe('A compelling headline for a Google Ad (max 30 characters).'),
    copy: z.string().describe('The body copy for the Google Ad (max 90 characters).'),
  }),
  promotionalEmail: z.object({
    subject: z.string().describe('An engaging subject line for a promotional email.'),
    body: z.string().describe('The full body of the promotional email, written in a compelling tone.'),
  }),
});
export type GenerateAdCopyOutput = z.infer<typeof GenerateAdCopyOutputSchema>;

export async function generateAdCopy(input: GenerateAdCopyInput): Promise<GenerateAdCopyOutput> {
  return generateAdCopyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAdCopyPrompt',
  input: { schema: GenerateAdCopyInputSchema },
  output: { schema: GenerateAdCopyOutputSchema },
  model: googleAI.model('gemini-2.5-pro'),
  prompt: `You are an expert digital marketer specializing in high-converting copy. Your task is to generate ad materials based on a marketing idea.

**Marketing Idea:** {{{marketingIdea}}}
**Tone:** {{{tone}}}

**Instructions:**
1.  **Google Ad:**
    *   Create a compelling, short headline (max 30 characters).
    *   Write concise ad copy (max 90 characters).
2.  **Promotional Email:**
    *   Write an engaging subject line.
    *   Compose a persuasive email body that expands on the marketing idea, using the specified tone.

**Output Format:**
Return a JSON object with the specified structure. Do not include any extra text or formatting.`,
});

const generateAdCopyFlow = ai.defineFlow(
  {
    name: 'generateAdCopyFlow',
    inputSchema: GenerateAdCopyInputSchema,
    outputSchema: GenerateAdCopyOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
