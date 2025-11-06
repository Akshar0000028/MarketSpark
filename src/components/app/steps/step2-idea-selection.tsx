'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/context/app-provider';
import { MarketingIdea } from '@/lib/types';
import { ArrowLeft, Calendar, Wand, Edit } from 'lucide-react';

export function Step2IdeaSelection() {
  const { marketingIdeas, setSelectedIdea, setCurrentStep } = useAppContext();

  const handleSelectIdea = (idea: MarketingIdea, step: 'caption' | 'campaign' | 'ad-copy') => {
    setSelectedIdea(idea);
    setCurrentStep(step);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Button
        variant="outline"
        onClick={() => setCurrentStep('details')}
        className="mb-6 group"
      >
        <ArrowLeft className="mr-2 transition-transform group-hover:-translate-x-1" />
        Back to Details
      </Button>
      <h2 className="text-3xl font-bold tracking-tight text-center mb-8">
        Your AI-Generated Marketing Ideas
      </h2>
      <Accordion type="single" collapsible className="w-full space-y-4">
        {marketingIdeas.map((idea, index) => (
          <AccordionItem value={`item-${index}`} key={index} className="border border-border/50 bg-card/50 rounded-lg backdrop-blur-sm">
            <AccordionTrigger className="text-lg px-6 hover:no-underline">
              {idea.title}
            </AccordionTrigger>
            <AccordionContent className="px-6">
              <p className="mb-4 text-muted-foreground">{idea.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {idea.hashtags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    #{tag}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => handleSelectIdea(idea, 'caption')} size="sm">
                  <Wand className="mr-2" />
                  Generate Caption
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => handleSelectIdea(idea, 'campaign')}
                   size="sm"
                >
                  <Calendar className="mr-2" />
                  Create Campaign Plan
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => handleSelectIdea(idea, 'ad-copy')}
                   size="sm"
                >
                  <Edit className="mr-2" />
                  Generate Ad Copy
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
