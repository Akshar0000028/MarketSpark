'use client';

import { generateCaption } from '@/ai/flows/generate-caption';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';
import { useAppContext } from '@/context/app-provider';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, Copy, Loader2, Wand } from 'lucide-react';
import { useState } from 'react';

type Platform = 'Instagram' | 'LinkedIn' | 'X';
type Tone = 'Friendly' | 'Professional' | 'Fun';

export function Step3CaptionGenerator() {
  const { selectedIdea, setCurrentStep } = useAppContext();
  const [platform, setPlatform] = useState<Platform>('Instagram');
  const [tone, setTone] = useState<Tone>('Friendly');
  const [isLoading, setIsLoading] = useState(false);
  const [caption, setCaption] = useState('');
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
    setCaption('');
    try {
      const result = await generateCaption(selectedIdea, platform, tone);
      setCaption(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description:
          'There was a problem generating the caption. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(caption);
    toast({
      title: 'Copied to clipboard!',
      description: 'The caption has been copied.',
    });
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
          <CardTitle>AI Content & Caption Generator</CardTitle>
          <CardDescription>
            Generate a social media post for your marketing idea.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold text-lg">{selectedIdea.title}</h3>
            <p className="text-muted-foreground">
              {selectedIdea.description}
            </p>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <Label>1. Select Platform</Label>
              <Tabs
                value={platform}
                onValueChange={(value) => setPlatform(value as Platform)}
                className="w-full"
              >
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="Instagram">Instagram</TabsTrigger>
                  <TabsTrigger value="LinkedIn">LinkedIn</TabsTrigger>
                  <TabsTrigger value="X">X</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <div className="space-y-4">
              <Label>2. Select Tone</Label>
              <RadioGroup
                value={tone}
                onValueChange={(value) => setTone(value as Tone)}
                className="flex space-x-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Friendly" id="r1" />
                  <Label htmlFor="r1">Friendly</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Professional" id="r2" />
                  <Label htmlFor="r2">Professional</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Fun" id="r3" />
                  <Label htmlFor="r3">Fun</Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          <Button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? (
              <Loader2 className="mr-2 animate-spin" />
            ) : (
              <Wand className="mr-2" />
            )}
            Generate Caption
          </Button>

          {caption && (
            <div className="space-y-4 pt-4">
              <Label>Generated Caption</Label>
              <div className="relative">
                <Textarea
                  readOnly
                  value={caption}
                  className="min-h-[200px] pr-12"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={handleCopy}
                >
                  <Copy />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
