import { BusinessDetails, MarketingIdea, CampaignPlan } from '@/lib/types';
import { createContext } from 'react';

export type AppStep = 'details' | 'ideas' | 'caption' | 'campaign';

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
}

export const AppContext = createContext<AppContextType | undefined>(undefined);
