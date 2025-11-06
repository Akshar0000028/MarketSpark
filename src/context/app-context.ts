import {
  BusinessDetails,
  MarketingIdea,
  CampaignPlan,
  AdCopy,
  AIAgent,
} from '@/lib/types';
import { createContext } from 'react';

export type AppStep = 'details' | 'ideas' | 'caption' | 'campaign' | 'ad-copy' | 'agent';

export interface AppContextType {
  currentStep: AppStep;
  setCurrentStep: (step: AppStep) => void;
  businessDetails: BusinessDetails | null;
  setBusinessDetails: (details: BusinessDetails) => void;
  marketingIdeas: MarketingIdea[];
  setMarketingIdeas: (ideas: MarketingIdea[]) => void;
  selectedIdea: MarketingIdea | null;
  setSelectedIdea: (idea: MarketingIdea) => void;
  campaignPlan: CampaignPlan | null;
  setCampaignPlan: (plan: CampaignPlan | null) => void;
  adCopy: AdCopy | null;
  setAdCopy: (adCopy: AdCopy | null) => void;
  generatedAgent: AIAgent | null;
  setGeneratedAgent: (agent: AIAgent | null) => void;
  agents: AIAgent[];
  addAgent: (agent: AIAgent) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);
