'use server';
/**
 * @fileOverview A campaign plan generation AI agent.
 */
import { ai } from '@/ai/genkit';
import { CampaignPlan, MarketingIdea } from '@/lib/types';
import { z } from 'zod';
import { googleAI } from '@genkit-ai/google-genai';

const GenerateCampaignPlanInputSchema = z.object({
  idea: z.object({
    title: z.string(),
    description: z.string(),
    hashtags: z.array(z.string()),
  }),
});

const GenerateCampaignPlanOutputSchema = z.object({
  days: z.array(
    z.object({
      day: z.number().describe('The day of the campaign (1-7).'),
      postIdea: z.string().describe('The idea for the social media post.'),
      formatType: z
        .enum(['Text', 'Image', 'Video', 'Reel'])
        .describe('The format of the post.'),
      engagementGoal: z
        .string()
        .describe('The goal for audience engagement.'),
    })
  ),
});

export async function generateCampaignPlan(
  idea: MarketingIdea
): Promise<CampaignPlan> {
  const result = await generateCampaignPlanFlow({ idea });
  return result;
}

const generateCampaignPlanPrompt = ai.definePrompt({
  name: 'generateCampaignPlanPrompt',
  input: { schema: GenerateCampaignPlanInputSchema },
  output: { schema: GenerateCampaignPlanOutputSchema },
  model: googleAI.model('gemini-1.5-flash-latest'),
  prompt: `You are a marketing strategist. For the marketing idea provided below, create a 7-day content calendar to execute it.

Marketing Idea:
Title: {{{idea.title}}}
Description: {{{idea.description}}}

For each day, provide a specific post idea, the format type (Text, Image, Video, or Reel), and a clear engagement goal (e.g., 'Increase comments by 20%', 'Drive 50 clicks to website').
`,
});

const generateCampaignPlanFlow = ai.defineFlow(
  {
    name: 'generateCampaignPlanFlow',
    inputSchema: GenerateCampaignPlanInputSchema,
    outputSchema: GenerateCampaignPlanOutputSchema,
  },
  async (input) => {
    const { output } = await generateCampaignPlanPrompt(input);
    return output!;
  }
);
