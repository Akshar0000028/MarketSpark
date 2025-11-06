'use server';

import { generateMarketingIdeas } from '@/ai/flows/generate-marketing-ideas';
import { generateCaption } from '@/ai/flows/generate-caption';
import { generateCampaignPlan } from '@/ai/flows/generate-campaign-plan';
import { generateAdCopy } from '@/ai/flows/generate-ad-copy';


import type {
  GenerateMarketingIdeasInput,
  GenerateCaptionInput,
  GenerateCampaignPlanInput,
  GenerateAdCopyInput,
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

const generateCaptionSchema = z.object({
  marketingIdea: z.string().min(3, 'Marketing idea is required.'),
  platform: z.string(),
  tone: z.string(),
});

export async function generateCaptionAction(input: GenerateCaptionInput) {
  const validation = generateCaptionSchema.safeParse(input);
  if (!validation.success) {
    throw new Error(validation.error.message);
  }
  const result = await generateCaption(validation.data as any);
  return result.caption;
}


const generateCampaignPlanSchema = z.object({
    marketingIdea: z.string().min(3, 'Marketing idea is required.'),
});

export async function generateCampaignPlanAction(input: GenerateCampaignPlanInput) {
    const validation = generateCampaignPlanSchema.safeParse(input);
    if (!validation.success) {
        throw new Error(validation.error.message);
    }
    const result = await generateCampaignPlan(validation.data);
    return result.campaignPlan;
}

const generateAdCopySchema = z.object({
    marketingIdea: z.string().min(3, 'Marketing idea is required.'),
    tone: z.string(),
});

export async function generateAdCopyAction(input: GenerateAdCopyInput) {
    const validation = generateAdCopySchema.safeParse(input);
    if (!validation.success) {
        throw new Error(validation.error.message);
    }
    const result = await generateAdCopy(validation.data as any);
    return result;
}
