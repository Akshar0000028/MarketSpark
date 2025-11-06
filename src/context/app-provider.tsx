'use client';

import React, { useState, ReactNode } from 'react';
import { AppContext, AppStep } from './app-context';
import {
  BusinessDetails,
  MarketingIdea,
  CampaignPlan,
  AdCopy,
  AIAgent,
} from '@/lib/types';

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentStep, setCurrentStep] = useState<AppStep>('details');
  const [businessDetails, setBusinessDetails] =
    useState<BusinessDetails | null>(null);
  const [marketingIdeas, setMarketingIdeas] = useState<MarketingIdea[]>([]);
  const [selectedIdea, setSelectedIdea] = useState<MarketingIdea | null>(null);
  const [campaignPlan, setCampaignPlan] = useState<CampaignPlan | null>(null);
  const [adCopy, setAdCopy] = useState<AdCopy | null>(null);
  const [generatedAgent, setGeneratedAgent] = useState<AIAgent | null>(null);
  const [agents, setAgents] = useState<AIAgent[]>([]);

  const addAgent = (agent: AIAgent) => {
    setAgents((prevAgents) => [...prevAgents, agent]);
  };

  const value = {
    currentStep,
    setCurrentStep,
    businessDetails,
    setBusinessDetails,
    marketingIdeas,
    setMarketingIdeas,
    selectedIdea,
    setSelectedIdea,
    campaignPlan,
    setCampaignPlan,
    adCopy,
    setAdCopy,
    generatedAgent,
    setGeneratedAgent,
    agents,
    addAgent,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = React.useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
