'use server';

/**
 * @fileOverview A marketing idea generation AI agent.
 *
 * - generateMarketingIdeas - A function that handles the marketing idea generation process.
 * - GenerateMarketingIdeasInput - The input type for the generateMarketingIdeas function.
 * - GenerateMarketingIdeasOutput - The return type for the generateMarketingIdeas function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';

const GenerateMarketingIdeasInputSchema = z.object({
  industry: z.string().describe('The industry of the business.'),
  targetAudience: z.string().describe('The target audience of the business.'),
  brandVoice: z.string().describe('The brand voice of the business.'),
});
export type GenerateMarketingIdeasInput = z.infer<typeof GenerateMarketingIdeasInputSchema>;

const GenerateMarketingIdeasOutputSchema = z.object({
  marketingIdeas: z.array(z.string()).describe('A list of tailored marketing ideas.'),
});
export type GenerateMarketingIdeasOutput = z.infer<typeof GenerateMarketingIdeasOutputSchema>;

export async function generateMarketingIdeas(input: GenerateMarketingIdeasInput): Promise<GenerateMarketingIdeasOutput> {
  return generateMarketingIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMarketingIdeasPrompt',
  input: {schema: GenerateMarketingIdeasInputSchema},
  output: {schema: GenerateMarketingIdeasOutputSchema},
  model: googleAI.model('gemini-2.5-pro'),
  prompt: `You are a marketing expert. Generate a list of marketing ideas based on the following business details:

Industry: {{{industry}}}
Target Audience: {{{targetAudience}}}
Brand Voice: {{{brandVoice}}}

Marketing Ideas:`,
});

const generateMarketingIdeasFlow = ai.defineFlow(
  {
    name: 'generateMarketingIdeasFlow',
    inputSchema: GenerateMarketingIdeasInputSchema,
    outputSchema: GenerateMarketingIdeasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
