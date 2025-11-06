'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/context/app-provider';
import { useState } from 'react';
import { generateCampaignPlanAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, CalendarDays, Download, FileText, BotMessageSquare, Video } from 'lucide-react';
import type { GenerateCampaignPlanOutput } from '@/lib/types';

export function CampaignPlanner() {
  const { selectedIdea } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);
  const [campaignPlan, setCampaignPlan] = useState<GenerateCampaignPlanOutput['campaignPlan'] | null>(null);
  const { toast } = useToast();

  const onSubmit = async () => {
    if (!selectedIdea) {
      toast({
        variant: 'destructive',
        title: 'No Idea Selected',
        description: 'Please select a marketing idea first.',
      });
      return;
    }

    setIsLoading(true);
    setCampaignPlan(null);
    try {
      const plan = await generateCampaignPlanAction({ marketingIdea: selectedIdea });
      setCampaignPlan(plan);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Campaign Plan Generation Failed',
        description:
          error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
    const formatIcons: { [key: string]: React.ReactNode } = {
        'Text': <FileText className="h-5 w-5 text-sky-500" />,
        'Image': <BotMessageSquare className="h-5 w-5 text-rose-500" />,
        'Reel': <Video className="h-5 w-5 text-fuchsia-500" />,
        'Story': <BotMessageSquare className="h-5 w-5 text-amber-500" />,
    };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Campaign Planner</CardTitle>
        <CardDescription>
          Generate a 7-day content calendar to bring your marketing idea to life.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={onSubmit} disabled={isLoading} className="w-full">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating Plan...
            </>
          ) : (
            <>
                <CalendarDays className="mr-2 h-4 w-4" />
                Generate 7-Day Campaign Plan
            </>
          )}
        </Button>

        {(isLoading || campaignPlan) && (
          <div className="mt-6">
            <div className="space-y-4">
              {isLoading &&
                Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="flex items-center space-x-4 animate-pulse p-4 rounded-lg bg-muted/30">
                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-muted-foreground/10"></div>
                        <div className="flex-1 space-y-2">
                            <div className="h-4 bg-muted-foreground/10 rounded w-3/4"></div>
                            <div className="h-4 bg-muted-foreground/10 rounded w-1/2"></div>
                        </div>
                    </div>
                ))}

              {campaignPlan && (
                <div className="space-y-4">
                  <div className='flex justify-end'>
                      <Button variant="outline" size="sm" disabled>
                          <Download className="mr-2 h-4 w-4"/>
                          Export (Coming Soon)
                      </Button>
                  </div>
                  <div className="border rounded-lg">
                    {campaignPlan.map((day, index) => (
                      <div key={day.day} className={`p-4 flex items-start gap-4 ${index < campaignPlan.length - 1 ? 'border-b' : ''}`}>
                         <div className="flex flex-col items-center">
                           <div className="bg-primary text-primary-foreground rounded-full h-8 w-8 flex items-center justify-center font-bold text-sm">
                             {day.day}
                           </div>
                           <p className="text-xs text-muted-foreground mt-1">DAY</p>
                         </div>
                         <div className="flex-1">
                           <p className="font-semibold">{day.postIdea}</p>
                           <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                             <div className="flex items-center gap-2">
                               {formatIcons[day.formatType] || <FileText className="h-5 w-5" />}
                               <span>{day.formatType}</span>
                             </div>
                             <div className="flex items-center gap-2">
                               <span className="font-semibold">Goal:</span>
                               <span>{day.engagementGoal}</span>
                             </div>
                           </div>
                         </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
