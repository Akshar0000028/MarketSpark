'use client';

import { generateAdCopy } from '@/ai/flows/generate-ad-copy';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { useAppContext } from '@/context/app-provider';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Copy, Loader2, Wand } from 'lucide-react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';

type Tone = 'Persuasive' | 'Informative' | 'Humorous';

export function Step5AdCopyGenerator() {
  const { selectedIdea, setCurrentStep, adCopy, setAdCopy } = useAppContext();
  const [tone, setTone] = useState<Tone>('Persuasive');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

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
    setIsLoading(true);
    setAdCopy(null);
    try {
      const result = await generateAdCopy(selectedIdea, tone);
      setAdCopy(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description:
          'There was a problem generating the ad copy. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Copied to clipboard!',
      description: `The ${field} has been copied.`,
    });
  };

  return (
    <div className="mx-auto max-w-3xl">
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
          <CardTitle className="text-center text-3xl">AI Ad Copy & Email Generator</CardTitle>
          <CardDescription className="text-center">
            Generate Google Ads and promotional emails for your marketing idea.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 rounded-lg border border-border/30 bg-secondary/30">
            <h3 className="font-semibold text-lg">{selectedIdea.title}</h3>
            <p className="text-muted-foreground mt-1">
              {selectedIdea.description}
            </p>
          </div>

          <Separator className="bg-border/30" />

          <div className="space-y-3">
            <Label>Select Tone</Label>
            <RadioGroup
              value={tone}
              onValueChange={(value) => setTone(value as Tone)}
              className="flex items-center space-x-4 h-10"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Persuasive" id="r1" />
                <Label htmlFor="r1">Persuasive</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Informative" id="r2" />
                <Label htmlFor="r2">Informative</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Humorous" id="r3" />
                <Label htmlFor="r3">Humorous</Label>
              </div>
            </RadioGroup>
          </div>

          <Button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full"
            size="lg"
          >
            {isLoading ? (
              <Loader2 className="mr-2 animate-spin" />
            ) : (
              <Wand className="mr-2" />
            )}
            Generate Ad & Email Content
          </Button>

          {adCopy && (
            <div className="space-y-6 pt-6">
              <Separator className="bg-border/30" />
              <h3 className="font-semibold text-xl text-center">
                Generated Content
              </h3>

              <div className="space-y-2">
                <Label>Google Ad Headline</Label>
                <div className="relative">
                  <Input readOnly value={adCopy.adHeadline} className="pr-12 bg-secondary/30" />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-1/2 right-1 -translate-y-1/2"
                    onClick={() => handleCopy(adCopy.adHeadline, 'headline')}
                  >
                    <Copy />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Google Ad Copy</Label>
                <div className="relative">
                  <Textarea
                    readOnly
                    value={adCopy.adCopy}
                    className="min-h-[100px] pr-12 bg-secondary/30"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={() => handleCopy(adCopy.adCopy, 'ad copy')}
                  >
                    <Copy />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Promotional Email Subject</Label>
                <div className="relative">
                  <Input
                    readOnly
                    value={adCopy.emailSubject}
                    className="pr-12 bg-secondary/30"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-1/2 right-1 -translate-y-1/2"
                    onClick={() =>
                      handleCopy(adCopy.emailSubject, 'email subject')
                    }
                  >
                    <Copy />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Promotional Email Body</Label>
                <div className="relative">
                  <Textarea
                    readOnly
                    value={adCopy.emailBody}
                    className="min-h-[250px] pr-12 bg-secondary/30"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2"
                    onClick={() => handleCopy(adCopy.emailBody, 'email body')}
                  >
                    <Copy />
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
