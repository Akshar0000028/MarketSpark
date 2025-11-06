'use server';
/**
 * @fileOverview An AI agent for chatting with a configured agent.
 */
import { ai } from '@/ai/genkit';
import { AIAgent } from '@/lib/types';
import { z } from 'zod';
import { googleAI } from '@genkit-ai/google-genai';

const ChatWithAgentInputSchema = z.object({
  agent: z.object({
    agent_name: z.string(),
    agent_description: z.string(),
    agent_personality: z.string(),
    main_goal: z.string(),
    core_capabilities: z.array(z.string()),
    example_prompts: z.array(z.string()),
    suggested_tools: z.array(z.string()),
  }),
  history: z.array(z.any()).optional(),
  message: z.string(),
});

export async function chatWithAgent(
  agent: AIAgent,
  history: any[],
  message: string
): Promise<string> {
  const result = await chatWithAgentFlow({ agent, history, message });
  return result;
}

const chatWithAgentFlow = ai.defineFlow(
  {
    name: 'chatWithAgentFlow',
    inputSchema: ChatWithAgentInputSchema,
    outputSchema: z.string(),
    model: googleAI.model('gemini-1.5-flash'),
  },
  async ({ agent, history, message }) => {
    const { text } = await ai.generate({
      prompt: `You are ${agent.agent_name}. 
Your personality is ${agent.agent_personality}. 
Your main goal is: ${agent.main_goal}. 
Your capabilities are: ${agent.core_capabilities.join(', ')}.

Here is the conversation history:
{{#each history}}
User: {{{this.user}}}
You: {{{this.agent}}}
{{/each}}

User's new message: 
{{{message}}}

Your response:`,
      model: googleAI.model('gemini-1.5-flash'),
      context: {
        agent,
        history,
        message,
      },
    });
    return text;
  }
);
