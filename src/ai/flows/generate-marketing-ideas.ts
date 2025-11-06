'use server';
/**
 * @fileOverview A marketing idea generation AI agent.
 */
import { ai } from '@/ai/genkit';
import { BusinessDetails, MarketingIdea } from '@/lib/types';
import { z } from 'zod';
import { googleAI } from '@genkit-ai/google-genai';

const GenerateMarketingIdeasInputSchema = z.object({
  industry: z.string().describe('The industry of the business.'),
  targetAudience: z.string().describe('The target audience of the business.'),
  brandVoice: z.string().describe('The brand voice of the business.'),
});

const GenerateMarketingIdeasOutputSchema = z.object({
  ideas: z.array(
    z.object({
      title: z.string().describe('The title of the marketing idea.'),
      description: z.string().describe('The description of the marketing idea.'),
      hashtags: z.array(z.string()).describe('A list of relevant hashtags.'),
    })
  ),
});

export async function generateMarketingIdeas(
  input: BusinessDetails
): Promise<MarketingIdea[]> {
  const result = await generateMarketingIdeasFlow(input);
  return result.ideas;
}

const generateMarketingIdeasPrompt = ai.definePrompt({
  name: 'generateMarketingIdeasPrompt',
  input: { schema: GenerateMarketingIdeasInputSchema },
  output: { schema: GenerateMarketingIdeasOutputSchema },
  model: googleAI.model('gemini-1.5-flash-latest'),
  prompt: `You are a marketing expert. Generate 5 creative marketing ideas for a business with the following details:
Industry: {{{industry}}}
Target Audience: {{{targetAudience}}}
Brand Voice: {{{brandVoice}}}

For each idea, provide a title, a brief description, and a list of 3-5 relevant hashtags.
`,
});

const generateMarketingIdeasFlow = ai.defineFlow(
  {
    name: 'generateMarketingIdeasFlow',
    inputSchema: GenerateMarketingIdeasInputSchema,
    outputSchema: GenerateMarketingIdeasOutputSchema,
  },
  async (input) => {
    const { output } = await generateMarketingIdeasPrompt(input);
    return output!;
  }
);
