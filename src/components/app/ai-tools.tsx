'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useAppContext } from '@/context/app-provider';
import { CaptionGenerator } from './tools/caption-generator';
import { BotMessageSquare } from 'lucide-react';
import { CampaignPlanner } from './tools/campaign-planner';
import { AdCopyGenerator } from './tools/ad-copy-generator';

export function AITools() {
  const { selectedIdea } = useAppContext();

  if (!selectedIdea) {
    return (
      <Card className="max-w-2xl mx-auto text-center">
        <CardHeader>
          <CardTitle>Select a Marketing Idea</CardTitle>
          <CardDescription>
            To get started, please go to the "Generate Ideas" tab and select an
            idea to work with.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center space-y-4 p-12">
            <BotMessageSquare className="h-16 w-16 text-muted-foreground/50" />
            <p className="font-semibold text-muted-foreground">Waiting for an idea...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
       <div className="text-left mb-8">
        <p className='text-sm text-muted-foreground'>Selected Idea:</p>
        <h1 className="text-xl font-semibold tracking-tight text-primary">{selectedIdea}</h1>
      </div>

      <div className="space-y-8">
        <CaptionGenerator />
        <CampaignPlanner />
        <AdCopyGenerator />
      </div>
    </div>
  );
}
