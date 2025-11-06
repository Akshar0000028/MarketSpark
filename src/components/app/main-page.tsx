'use client';

import React, { createContext, useContext, useState } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import StepIndicator from './step-indicator';
import type {
  GenerateMarketingIdeasInput,
  RefineMarketingIdeaInput,
} from '@/lib/types';
import { generateIdeasAction, refineAndCreateVideoAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Step1BusinessDetails } from './steps/step1-business-details';
import { Step2IdeaSelection } from './steps/step2-idea-selection';
import { Step3VideoGeneration } from './steps/step3-video-generation';
import { Step4DownloadAndEdit } from './steps/step4-download-and-edit';
import { Button } from '../ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type StepContextType = {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
};

const StepContext = createContext<StepContextType | undefined>(undefined);

export function useStep() {
  const context = useContext(StepContext);
  if (!context) {
    throw new Error('useStep must be used within a StepProvider');
  }
  return context;
}

const WelcomeScreen = ({ onStart }: { onStart: () => void }) => {
    const welcomeImage = PlaceHolderImages.find(img => img.id === 'welcome-hero');
    return (
        <div className="text-center flex flex-col items-center justify-center h-full">
            <div className="relative w-full max-w-2xl aspect-video mb-8">
                {welcomeImage && <Image src={welcomeImage.imageUrl} alt={welcomeImage.description} fill data-ai-hint={welcomeImage.imageHint} className="rounded-lg object-cover" />}
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">Welcome to MarketSpark</h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl">
                Your AI-powered assistant for social media marketing. Turn your business details into engaging video content in minutes.
            </p>
            <Button size="lg" className="mt-8 bg-accent hover:bg-accent/90" onClick={onStart}>
                Get Started
            </Button>
        </div>
    )
};


export function MainPage() {
  const [step, setStep] = useState(0); // 0 for welcome screen
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const [businessDetails, setBusinessDetails] =
    useState<GenerateMarketingIdeasInput | null>(null);
  const [marketingIdeas, setMarketingIdeas] = useState<string[]>([]);
  const [selectedIdea, setSelectedIdea] = useState<string | null>(null);
  const [videoResult, setVideoResult] = useState<{
    videoDataUri: string;
    refinedIdea: string;
    musicSuggestion: string;
  } | null>(null);

  const handleDetailsSubmit = async (data: GenerateMarketingIdeasInput) => {
    setIsLoading(true);
    try {
      const ideas = await generateIdeasAction(data);
      if (ideas && ideas.length > 0) {
        setBusinessDetails(data);
        setMarketingIdeas(ideas);
        setStep(2);
      } else {
        toast({
          variant: 'destructive',
          title: 'No Ideas Generated',
          description:
            'Our AI couldn\'t generate ideas. Please try different details.',
        });
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description:
          error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleIdeaSelect = (idea: string) => {
    setSelectedIdea(idea);
    setStep(3);
  };
  
  const handleCreateVideo = async (refinement: { additionalInstructions: string }) => {
    if (!businessDetails || !selectedIdea) return;
    
    setIsLoading(true);
    setStep(3); // To show loading in step 3 component
    
    const input: RefineMarketingIdeaInput = {
      ...businessDetails,
      marketingIdea: selectedIdea,
      additionalInstructions: refinement.additionalInstructions,
    };

    try {
      const result = await refineAndCreateVideoAction(input);
      if (result?.videoDataUri) {
        setVideoResult(result);
        setStep(4);
      } else {
        throw new Error('Video generation failed.');
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Video Creation Error',
        description:
          error instanceof Error ? error.message : 'Could not create video.',
      });
      setStep(3); // Go back to refinement step
    } finally {
        setIsLoading(false);
    }
  };
  
  const handleRegenerate = async (refinement: { additionalInstructions: string }) => {
    if (!businessDetails || !selectedIdea) return;

    setIsLoading(true);
    const input: RefineMarketingIdeaInput = {
      ...businessDetails,
      marketingIdea: videoResult?.refinedIdea || selectedIdea,
      additionalInstructions: refinement.additionalInstructions
    };

    try {
      const result = await refineAndCreateVideoAction(input);
      if (result?.videoDataUri) {
        setVideoResult(result);
      } else {
        throw new Error('Video regeneration failed.');
      }
    } catch (error) {
       toast({
        variant: 'destructive',
        title: 'Video Creation Error',
        description: error instanceof Error ? error.message : 'Could not regenerate video.',
      });
    } finally {
      setIsLoading(false);
    }
  };


  const reset = () => {
    setStep(1);
    setIsLoading(false);
    setMarketingIdeas([]);
    setSelectedIdea(null);
    setVideoResult(null);
  }

  const renderStep = () => {
    switch (step) {
      case 0:
        return <WelcomeScreen onStart={() => setStep(1)} />;
      case 1:
        return (
          <Step1BusinessDetails
            onSubmit={handleDetailsSubmit}
            isLoading={isLoading}
            defaultValues={businessDetails ?? undefined}
          />
        );
      case 2:
        return (
          <Step2IdeaSelection
            ideas={marketingIdeas}
            onSelect={handleIdeaSelect}
            onBack={() => setStep(1)}
          />
        );
      case 3:
        return (
          <Step3VideoGeneration
            selectedIdea={selectedIdea!}
            onSubmit={handleCreateVideo}
            onBack={() => setStep(2)}
            isLoading={isLoading}
          />
        );
      case 4:
        return (
          <Step4DownloadAndEdit
            videoUrl={videoResult!.videoDataUri}
            refinedIdea={videoResult!.refinedIdea}
            musicSuggestion={videoResult!.musicSuggestion}
            onRegenerate={handleRegenerate}
            onStartOver={reset}
            isLoading={isLoading}
          />
        );
      default:
        return <WelcomeScreen onStart={() => setStep(1)} />;
    }
  };

  return (
    <StepContext.Provider value={{ step, setStep }}>
      <SidebarProvider>
        <Sidebar variant="inset" collapsible="icon">
          <SidebarHeader>
            <Logo />
          </SidebarHeader>
          <SidebarContent>
            {step > 0 && <StepIndicator />}
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
            <main className="flex-1 p-4 md:p-8 overflow-auto">
             {renderStep()}
            </main>
        </SidebarInset>
      </SidebarProvider>
    </StepContext.Provider>
  );
}
