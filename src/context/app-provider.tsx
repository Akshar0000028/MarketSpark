'use client';

import React, { useState, ReactNode } from 'react';
import { AppContext, AppStep } from './app-context';
import { BusinessDetails, MarketingIdea } from '@/lib/types';

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [currentStep, setCurrentStep] = useState<AppStep>('details');
  const [businessDetails, setBusinessDetails] = useState<BusinessDetails | null>(
    null
  );
  const [marketingIdeas, setMarketingIdeas] = useState<MarketingIdea[]>([]);

  const value = {
    currentStep,
    setCurrentStep,
    businessDetails,
    setBusinessDetails,
    marketingIdeas,
    setMarketingIdeas,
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
