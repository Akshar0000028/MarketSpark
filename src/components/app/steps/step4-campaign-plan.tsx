'use client';

import { generateCampaignPlan } from '@/ai/flows/generate-campaign-plan';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useAppContext } from '@/context/app-provider';
import { useToast } from '@/hooks/use-toast';
import { CampaignPlan } from '@/lib/types';
import { ArrowLeft, Calendar, Loader2, Wand, FileText, Download } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Step4CampaignPlan() {
  const { selectedIdea, setCurrentStep, campaignPlan, setCampaignPlan } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (selectedIdea && !campaignPlan) {
      handleGenerate();
    }
  }, [selectedIdea, campaignPlan]);

  if (!selectedIdea) {
    return (
      <div className="text-center">
        <p>No idea selected. Please go back and choose one.</p>
        <Button onClick={() => setCurrentStep('ideas')} className="mt-4">
          <ArrowLeft className="mr-2" />
          Back to Ideas
        </Button>
      </div>
    );
  }

  const handleGenerate = async () => {
    if (!selectedIdea) return;
    setIsLoading(true);
    setCampaignPlan(null);
    try {
      const result = await generateCampaignPlan(selectedIdea);
      setCampaignPlan(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description:
          'There was a problem generating the campaign plan. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Button
        variant="ghost"
        onClick={() => setCurrentStep('ideas')}
        className="mb-4"
      >
        <ArrowLeft className="mr-2" />
        Back to Ideas
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>7-Day Campaign Plan</CardTitle>
          <CardDescription>
            A marketing plan for your idea: <span className="font-semibold">{selectedIdea.title}</span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="mr-2 h-8 w-8 animate-spin" />
              <p>Generating your campaign...</p>
            </div>
          )}
          {campaignPlan && (
            <div className="space-y-6">
                 <div className="flex justify-end gap-2">
                <Button variant="outline" disabled>
                    <Download className="mr-2" />
                    Export Plan
                </Button>
            </div>
            <Separator/>
              {campaignPlan.days.map((day) => (
                <div key={day.day} className="p-4 border rounded-lg">
                  <h4 className="font-bold text-lg mb-2">Day {day.day}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="font-semibold text-muted-foreground">Post Idea</p>
                      <p>{day.postIdea}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-muted-foreground">Format</p>
                      <p>{day.formatType}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-muted-foreground">Engagement Goal</p>
                      <p>{day.engagementGoal}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
