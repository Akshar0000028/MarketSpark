'use server';

import { generateMarketingIdeas } from '@/ai/flows/generate-marketing-ideas';
import { refineMarketingIdea } from '@/ai/flows/refine-marketing-idea';
import { createShortVideoContent } from '@/ai/flows/create-short-video-content';
import type {
  GenerateMarketingIdeasInput,
  RefineMarketingIdeaInput,
} from '@/lib/types';
import { z } from 'zod';

const generateIdeasSchema = z.object({
  industry: z.string().min(3, 'Industry is required.'),
  targetAudience: z.string().min(3, 'Target audience is required.'),
  brandVoice: z.string().min(3, 'Brand voice is required.'),
});

export async function generateIdeasAction(input: GenerateMarketingIdeasInput) {
  const validation = generateIdeasSchema.safeParse(input);
  if (!validation.success) {
    throw new Error(validation.error.message);
  }
  const result = await generateMarketingIdeas(validation.data);
  return result.marketingIdeas;
}

const refineAndCreateVideoSchema = z.object({
  marketingIdea: z.string(),
  targetAudience: z.string(),
  brandVoice: z.string(),
  additionalInstructions: z.string(),
});

export async function refineAndCreateVideoAction(
  input: RefineMarketingIdeaInput
) {
  const validation = refineAndCreateVideoSchema.safeParse(input);
  if (!validation.success) {
    throw new Error(validation.error.message);
  }

  // Combine instructions for the video generation prompt
  const finalPrompt = `${validation.data.marketingIdea}. ${validation.data.additionalInstructions}`;
  
  const videoResult = await createShortVideoContent({
    marketingIdea: finalPrompt,
  });

  return { ...videoResult, refinedIdea: finalPrompt };
}
