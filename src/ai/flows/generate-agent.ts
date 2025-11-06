'use server';
/**
 * @fileOverview An AI agent configuration generator.
 */
import { ai } from '@/ai/genkit';
import { MarketingIdea, AIAgent } from '@/lib/types';
import { z } from 'zod';
import { googleAI } from '@genkit-ai/google-genai';

const GenerateAgentInputSchema = z.object({
  idea: z.object({
    title: z.string(),
    description: z.string(),
    hashtags: z.array(z.string()),
  }),
});

const GenerateAgentOutputSchema = z.object({
  agent_name: z.string().describe('A short, catchy name for the agent.'),
  agent_description: z.string().describe('1-2 lines about what the agent does.'),
  agent_personality: z.string().describe('e.g., professional, friendly, witty, strategic.'),
  main_goal: z.string().describe('The specific marketing goal the agent helps with.'),
  core_capabilities: z.array(z.string()).describe('A list of 3-5 things the agent can do.'),
  example_prompts: z.array(z.string()).describe('3 example user queries the agent can handle.'),
  suggested_tools: z.array(z.string()).describe('Optional; e.g., content writing, email drafting, analytics tips.'),
});

export async function generateAgent(
  idea: MarketingIdea
): Promise<AIAgent> {
  const result = await generateAgentFlow({ idea });
  return result;
}

const generateAgentPrompt = ai.definePrompt({
  name: 'generateAgentPrompt',
  input: { schema: GenerateAgentInputSchema },
  output: { schema: GenerateAgentOutputSchema },
  model: googleAI.model('gemini-1.5-flash'),
  prompt: `You are an expert AI agent builder. 
Given a marketing idea, generate a structured AI Agent configuration JSON.

Input (example):
"Promote your new skincare product with influencer collaborations"

Output (JSON):
{
  "agent_name": "Influencer Outreach Agent",
  "agent_description": "Helps discover, evaluate, and message influencers to boost brand visibility.",
  "agent_personality": "Professional, persuasive, and creative",
  "main_goal": "Build partnerships with influencers for brand campaigns",
  "core_capabilities": [
    "Suggest top influencers in the niche",
    "Generate collaboration outreach messages",
    "Recommend campaign hashtags and timing",
    "Summarize influencer engagement performance"
  ],
  "example_prompts": [
    "Find me 5 micro-influencers for eco-friendly brands",
    "Write a DM for a skincare influencer partnership",
    "Suggest hashtags for a collaboration giveaway"
  ],
  "suggested_tools": ["Instagram Search", "Email Outreach", "Trend Analysis"]
}
Return only valid JSON.

Input:
"{{{idea.title}}}: {{{idea.description}}}"
`,
});

const generateAgentFlow = ai.defineFlow(
  {
    name: 'generateAgentFlow',
    inputSchema: GenerateAgentInputSchema,
    outputSchema: GenerateAgentOutputSchema,
  },
  async (input) => {
    const { output } = await generateAgentPrompt(input);
    return output!;
  }
);
