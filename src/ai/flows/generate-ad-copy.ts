'use server';
/**
 * @fileOverview An ad copy and email generation AI agent.
 */
import { ai } from '@/ai/genkit';
import { MarketingIdea, AdCopy } from '@/lib/types';
import { z } from 'zod';
import { googleAI } from '@genkit-ai/google-genai';

const GenerateAdCopyInputSchema = z.object({
  idea: z.object({
    title: z.string(),
    description: z.string(),
    hashtags: z.array(z.string()),
  }),
  tone: z.enum(['Persuasive', 'Informative', 'Humorous']),
});

const GenerateAdCopyOutputSchema = z.object({
  adHeadline: z.string().describe('The headline for a Google Ad.'),
  adCopy: z.string().describe('The body copy for a Google Ad.'),
  emailSubject: z.string().describe('The subject line for a promotional email.'),
  emailBody: z.string().describe('The body content for a promotional email.'),
});

export async function generateAdCopy(
  idea: MarketingIdea,
  tone: 'Persuasive' | 'Informative' | 'Humorous'
): Promise<AdCopy> {
  const result = await generateAdCopyFlow({ idea, tone });
  return result;
}

const generateAdCopyPrompt = ai.definePrompt({
  name: 'generateAdCopyPrompt',
  input: { schema: GenerateAdCopyInputSchema },
  output: { schema: GenerateAdCopyOutputSchema },
  model: googleAI.model('gemini-1.5-flash-latest'),
  prompt: `You are an expert copywriter. For the marketing idea provided, generate ad copy and a promotional email with a {{tone}} tone.

Marketing Idea:
Title: {{{idea.title}}}
Description: {{{idea.description}}}

Generate the following:
1. A catchy Google Ad headline (max 30 characters).
2. A compelling Google Ad copy (max 90 characters).
3. An engaging subject line for a promotional email.
4. The body of the promotional email.
`,
});

const generateAdCopyFlow = ai.defineFlow(
  {
    name: 'generateAdCopyFlow',
    inputSchema: GenerateAdCopyInputSchema,
    outputSchema: GenerateAdCopyOutputSchema,
  },
  async (input) => {
    const { output } = await generateAdCopyPrompt(input);
    return output!;
  }
);
