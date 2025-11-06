'use client';

import { Logo } from '@/components/logo';
import { Step1BusinessDetails } from './steps/step1-business-details';
import { Step2IdeaSelection } from './steps/step2-idea-selection';
import { Step3CaptionGenerator } from './steps/step3-caption-generator';
import { useAppContext } from '@/context/app-provider';
import { Separator } from '@/components/ui/separator';
import { Step4CampaignPlan } from './steps/step4-campaign-plan';
import { Step5AdCopyGenerator } from './steps/step5-ad-copy-generator';
import { Step6AgentGenerator } from './steps/step6-agent-generator';

export function MainPage() {
  const { currentStep } = useAppContext();

  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8">
      <div className="w-full max-w-4xl">
        <header className="flex flex-col items-center justify-center py-8">
          <Logo className="text-3xl" />
          <p className="mt-2 text-center text-lg text-muted-foreground">
            Your AI-Powered Social Media Marketing Assistant
          </p>
        </header>
        <Separator className="my-4" />

        <div className="mt-8">
          {currentStep === 'details' && <Step1BusinessDetails />}
          {currentStep === 'ideas' && <Step2IdeaSelection />}
          {currentStep === 'caption' && <Step3CaptionGenerator />}
          {currentStep === 'campaign' && <Step4CampaignPlan />}
          {currentStep === 'ad-copy' && <Step5AdCopyGenerator />}
          {currentStep === 'agent' && <Step6AgentGenerator />}
        </div>
      </div>
    </main>
  );
}
