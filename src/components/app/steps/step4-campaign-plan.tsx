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
import {
  ArrowLeft,
  Loader2,
  Download,
  Image,
  Text,
  Video,
  Film,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import jsPDF from 'jspdf';

const formatIcons = {
  Image: <Image className="h-5 w-5 text-muted-foreground" />,
  Text: <Text className="h-5 w-5 text-muted-foreground" />,
  Video: <Video className="h-5 w-5 text-muted-foreground" />,
  Reel: <Film className="h-5 w-5 text-muted-foreground" />,
};

export function Step4CampaignPlan() {
  const { selectedIdea, setCurrentStep, campaignPlan, setCampaignPlan } =
    useAppContext();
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

  const handleExport = () => {
    if (!campaignPlan || !selectedIdea) return;

    const doc = new jsPDF();
    const margin = 15;
    let y = 20;

    // Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('7-Day Marketing Campaign Plan', margin, y);
    y += 10;

    // Idea Title
    doc.setFontSize(14);
    doc.text(`For: ${selectedIdea.title}`, margin, y);
    y += 10;
    doc.setLineWidth(0.5);
    doc.line(margin, y, doc.internal.pageSize.width - margin, y);
    y += 10;

    campaignPlan.days.forEach((day) => {
      if (y > 260) {
        doc.addPage();
        y = 20;
      }

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.text(`Day ${day.day}`, margin, y);
      y += 7;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      
      const postIdeaLines = doc.splitTextToSize(
        `Post Idea: ${day.postIdea}`,
        doc.internal.pageSize.width - margin * 2
      );
      doc.text(postIdeaLines, margin, y);
      y += postIdeaLines.length * 5;

      doc.text(`Format: ${day.formatType}`, margin, y);
      y += 7;

      const engagementGoalLines = doc.splitTextToSize(
        `Engagement Goal: ${day.engagementGoal}`,
        doc.internal.pageSize.width - margin * 2
      );
      doc.text(engagementGoalLines, margin, y);
      y += engagementGoalLines.length * 5 + 5;
    });

    doc.save(`MarketSpark_Campaign_Plan_${selectedIdea.title.replace(/\s+/g, '_')}.pdf`);
     toast({
      title: 'Export Successful!',
      description: 'Your campaign plan has been downloaded as a PDF.',
    });
  };

  return (
    <div className="mx-auto max-w-4xl">
      <Button
        variant="outline"
        onClick={() => setCurrentStep('ideas')}
        className="mb-6 group"
      >
        <ArrowLeft className="mr-2 transition-transform group-hover:-translate-x-1" />
        Back to Ideas
      </Button>

      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-center text-3xl">
            7-Day Campaign Plan
          </CardTitle>
          <CardDescription className="text-center">
            A marketing plan for your idea:{' '}
            <span className="font-semibold text-primary/80">
              {selectedIdea.title}
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex flex-col justify-center items-center h-64">
              <Loader2 className="mr-2 h-10 w-10 animate-spin" />
              <p className="mt-4 text-lg text-muted-foreground">
                Generating your campaign...
              </p>
            </div>
          )}
          {campaignPlan && (
            <div className="space-y-6">
              <div className="flex justify-end gap-2">
                <Button variant="secondary" onClick={handleExport}>
                  <Download className="mr-2" />
                  Export Plan
                </Button>
              </div>
              <Separator className="bg-border/30" />
              {campaignPlan.days.map((day) => (
                <div
                  key={day.day}
                  className="p-4 border border-border/30 rounded-lg bg-secondary/30 transition-all hover:border-border/60"
                >
                  <h4 className="font-bold text-lg mb-3">Day {day.day}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="md:col-span-2">
                      <p className="font-semibold text-muted-foreground">
                        Post Idea
                      </p>
                      <p className="mt-1">{day.postIdea}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-muted-foreground">
                        Format
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        {formatIcons[day.formatType]}
                        <p>{day.formatType}</p>
                      </div>
                    </div>
                    <div className="md:col-span-3">
                      <p className="font-semibold text-muted-foreground">
                        Engagement Goal
                      </p>
                      <p className="mt-1">{day.engagementGoal}</p>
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
