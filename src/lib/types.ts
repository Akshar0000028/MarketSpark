import type {
  GenerateMarketingIdeasInput as GenkitGenerateMarketingIdeasInput,
  GenerateMarketingIdeasOutput,
} from '@/ai/flows/generate-marketing-ideas';
import type {
  GenerateCaptionInput as GenkitGenerateCaptionInput,
  GenerateCaptionOutput,
} from '@/ai/flows/generate-caption';
import type {
  GenerateCampaignPlanInput as GenkitGenerateCampaignPlanInput,
  GenerateCampaignPlanOutput,
} from '@/ai/flows/generate-campaign-plan';
import type {
  GenerateAdCopyInput as GenkitGenerateAdCopyInput,
  GenerateAdCopyOutput,
} from '@/ai/flows/generate-ad-copy';


// Re-exporting for easy import across the app
export type {
  GenerateMarketingIdeasOutput,
  GenerateCaptionOutput,
  GenerateCampaignPlanOutput,
  GenerateAdCopyOutput,
};

// We create a more specific type for the form, as the Genkit types are broad.
export type GenerateMarketingIdeasInput = {
  industry: string;
  targetAudience: string;
  brandVoice: string;
};

export type GenerateCaptionInput = {
  marketingIdea: string;
  platform: 'Instagram' | 'LinkedIn' | 'Twitter (X)';
  tone: 'Friendly' | 'Professional' | 'Fun';
};

export type GenerateCampaignPlanInput = {
    marketingIdea: string;
};

export type GenerateAdCopyInput = {
    marketingIdea: string;
    tone: 'Persuasive' | 'Informative' | 'Humorous';
};
