'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { useToast } from '@/hooks/use-toast';
import type { GenerateMarketingIdeasInput } from '@/lib/types';
import { generateIdeasAction } from '@/app/actions';

type AppContextType = {
  businessDetails: GenerateMarketingIdeasInput | null;
  setBusinessDetails: React.Dispatch<React.SetStateAction<GenerateMarketingIdeasInput | null>>;
  marketingIdeas: string[];
  setMarketingIdeas: React.Dispatch<React.SetStateAction<string[]>>;
  selectedIdea: string | null;
  setSelectedIdea: React.Dispatch<React.SetStateAction<string | null>>;
  isGeneratingIdeas: boolean;
  handleDetailsSubmit: (data: GenerateMarketingIdeasInput, forceRefresh?: boolean) => Promise<void>;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [businessDetails, setBusinessDetails] = useState<GenerateMarketingIdeasInput | null>(null);
  const [marketingIdeas, setMarketingIdeas] = useState<string[]>([]);
  const [selectedIdea, setSelectedIdea] = useState<string | null>(null);
  const [isGeneratingIdeas, setIsGeneratingIdeas] = useState(false);
  const { toast } = useToast();

  const handleDetailsSubmit = async (data: GenerateMarketingIdeasInput, forceRefresh = false) => {
    if (forceRefresh) {
        setMarketingIdeas([]);
        setSelectedIdea(null);
        return;
    }
    setIsGeneratingIdeas(true);
    try {
      const ideas = await generateIdeasAction(data);
      if (ideas && ideas.length > 0) {
        setBusinessDetails(data);
        setMarketingIdeas(ideas);
      } else {
        toast({
          variant: 'destructive',
          title: 'No Ideas Generated',
          description: "Our AI couldn't generate ideas. Please try different details.",
        });
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsGeneratingIdeas(false);
    }
  };

  return (
    <AppContext.Provider
      value={{
        businessDetails,
        setBusinessDetails,
        marketingIdeas,
        setMarketingIdeas,
        selectedIdea,
        setSelectedIdea,
        isGeneratingIdeas,
        handleDetailsSubmit,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
