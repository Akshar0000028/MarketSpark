'use server';

/**
 * @fileOverview Generates a 7-day marketing campaign plan.
 *
 * - generateCampaignPlan - A function that creates a week-long content calendar.
 * - GenerateCampaignPlanInput - The input type for the generateCampaignPlan function.
 * - GenerateCampaignPlanOutput - The return type for the generateCampaignPlan function.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { z } from 'genkit';

const GenerateCampaignPlanInputSchema = z.object({
  marketingIdea: z.string().describe('The core marketing idea for the campaign.'),
});
export type GenerateCampaignPlanInput = z.infer<typeof GenerateCampaignPlanInputSchema>;

const DailyPlanSchema = z.object({
  day: z.number().describe('The day of the campaign (1-7).'),
  postIdea: z.string().describe('A concise idea for the social media post for that day.'),
  formatType: z.enum(['Text', 'Image', 'Reel', 'Story']).describe('The format of the content (e.g., Text, Image, Reel).'),
  engagementGoal: z.string().describe('The primary goal for the post (e.g., Increase shares, Drive comments).'),
});

const GenerateCampaignPlanOutputSchema = z.object({
  campaignPlan: z.array(DailyPlanSchema).describe('A 7-day marketing campaign plan.'),
});
export type GenerateCampaignPlanOutput = z.infer<typeof GenerateCampaignPlanOutputSchema>;

export async function generateCampaignPlan(input: GenerateCampaignPlanInput): Promise<GenerateCampaignPlanOutput> {
  return generateCampaignPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCampaignPlanPrompt',
  input: { schema: GenerateCampaignPlanInputSchema },
  output: { schema: GenerateCampaignPlanOutputSchema },
  model: googleAI.model('gemini-2.5-pro'),
  prompt: `You are a master marketing strategist. Your task is to create a 7-day content campaign plan based on a single marketing idea.

**Marketing Idea:** {{{marketingIdea}}}

**Instructions:**
1.  Create a plan for 7 days.
2.  For each day, provide a unique post idea that builds on the previous days.
3.  Specify the format for each post (e.g., Text, Image, Reel, Story).
4.  Define a clear engagement goal for each post.
5.  The output must be a JSON object containing a 'campaignPlan' array, with each element representing a day.

**Example Daily Plan:**
- Day 1: Announce the new "Eco-Friendly Jeans" line. Format: High-quality Image. Goal: Generate excitement.
- Day 2: Behind the scenes of making the jeans. Format: Reel. Goal: Build authenticity.
`,
});

const generateCampaignPlanFlow = ai.defineFlow(
  {
    name: 'generateCampaignPlanFlow',
    inputSchema: GenerateCampaignPlanInputSchema,
    outputSchema: GenerateCampaignPlanOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
