import type {
  GenerateMarketingIdeasInput as GenkitGenerateMarketingIdeasInput,
  GenerateMarketingIdeasOutput,
} from '@/ai/flows/generate-marketing-ideas';
import type {
  RefineMarketingIdeaInput as GenkitRefineMarketingIdeaInput,
  RefineMarketingIdeaOutput,
} from '@/ai/flows/refine-marketing-idea';
import type {
  CreateShortVideoContentInput,
  CreateShortVideoContentOutput,
} from '@/ai/flows/create-short-video-content';

// Re-exporting for easy import across the app
export type {
  GenerateMarketingIdeasOutput,
  RefineMarketingIdeaOutput,
  CreateShortVideoContentInput,
  CreateShortVideoContentOutput,
};

// We create a more specific type for the form, as the Genkit types are broad.
export type GenerateMarketingIdeasInput = {
  industry: string;
  targetAudience: string;
  brandVoice: string;
};

export type RefineMarketingIdeaInput = {
  marketingIdea: string;
  targetAudience: string;
  brandVoice: string;
  additionalInstructions: string;
};
