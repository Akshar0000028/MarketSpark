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
import { ArrowLeft, Calendar, FileText, Wand, Edit, Bot } from 'lucide-react';

export function Step2IdeaSelection() {
  const { marketingIdeas, setSelectedIdea, setCurrentStep } = useAppContext();

  const handleSelectIdea = (idea: MarketingIdea, step: 'caption' | 'campaign' | 'ad-copy' | 'agent') => {
    setSelectedIdea(idea);
    setCurrentStep(step);
  };

  return (
    <div>
      <Button
        variant="ghost"
        onClick={() => setCurrentStep('details')}
        className="mb-4"
      >
        <ArrowLeft className="mr-2" />
        Back
      </Button>
      <h2 className="text-2xl font-bold tracking-tight text-center mb-6">
        Here are your marketing ideas!
      </h2>
      <Accordion type="single" collapsible className="w-full">
        {marketingIdeas.map((idea, index) => (
          <AccordionItem value={`item-${index}`} key={index}>
            <AccordionTrigger className="text-lg">
              {idea.title}
            </AccordionTrigger>
            <AccordionContent>
              <p className="mb-4 text-muted-foreground">{idea.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {idea.hashtags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => handleSelectIdea(idea, 'caption')}>
                  <Wand className="mr-2" />
                  Generate Caption
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleSelectIdea(idea, 'campaign')}
                >
                  <Calendar className="mr-2" />
                  Create Campaign Plan
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleSelectIdea(idea, 'ad-copy')}
                >
                  <Edit className="mr-2" />
                  Generate Ad Copy
                </Button>
                 <Button
                  variant="outline"
                  onClick={() => handleSelectIdea(idea, 'agent')}
                >
                  <Bot className="mr-2" />
                  Create AI Agent
                </Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
