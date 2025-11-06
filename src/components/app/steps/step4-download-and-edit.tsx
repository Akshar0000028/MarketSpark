'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Loader2, Share2, Twitter, Facebook, Instagram, Wand2, Music } from 'lucide-react';

const formSchema = z.object({
  additionalInstructions: z.string().min(2, {
    message: 'Please provide some instructions.',
  }),
});

type Step4Props = {
  videoUrl: string;
  refinedIdea: string;
  musicSuggestion: string;
  onRegenerate: (data: { additionalInstructions: string }) => void;
  onStartOver: () => void;
  isLoading: boolean;
};

export function Step4DownloadAndEdit({
  videoUrl,
  refinedIdea,
  musicSuggestion,
  onRegenerate,
  onStartOver,
  isLoading,
}: Step4Props) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      additionalInstructions: '',
    },
  });
  
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = videoUrl;
    link.setAttribute('download', 'marketspark-video.mp4');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Video is Ready!</CardTitle>
            <CardDescription>
              Preview your AI-generated video below. Download it, share it, or ask the AI for edits.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
                <div className="aspect-video bg-muted rounded-lg flex flex-col items-center justify-center">
                    <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                    <p className="text-muted-foreground">AI is applying your edits...</p>
                </div>
            ) : (
                <video src={videoUrl} controls className="w-full aspect-video rounded-lg bg-black" />
            )}
            <div className="mt-6 flex flex-col sm:flex-row gap-4">
              <Button onClick={handleDownload} className="w-full">
                <Download className="mr-2 h-4 w-4" /> Download Video
              </Button>
              <div className="w-full flex gap-2">
                <Button variant="outline" className="w-full">
                  <Share2 className="mr-2 h-4 w-4" /> Share
                </Button>
                <Button variant="outline" size="icon"><Twitter className="h-4 w-4 text-sky-500"/></Button>
                <Button variant="outline" size="icon"><Facebook className="h-4 w-4 text-blue-600"/></Button>
                <Button variant="outline" size="icon"><Instagram className="h-4 w-4 text-pink-500"/></Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wand2 className="h-5 w-5 text-accent"/>
              AI Editing Suite
            </CardTitle>
            <CardDescription>
              Not quite right? Tell the AI what to change.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <div className="mb-4 p-3 bg-muted/50 rounded-lg text-xs">
                <p className="font-semibold text-foreground">Current Prompt:</p>
                <p className="text-muted-foreground">{refinedIdea}</p>
            </div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onRegenerate)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="additionalInstructions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tell the AI what to change:</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., 'Change the background to a city skyline.' or 'Make the music more cinematic.'"
                          className="resize-none"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Regenerating...
                    </>
                  ) : (
                    'Regenerate Video'
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Music className="h-5 w-5 text-accent" />
                    Music Suggestion
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">{musicSuggestion}</p>
            </CardContent>
        </Card>
        <Button variant="link" onClick={onStartOver} className="w-full">
          Start Over with a New Idea
        </Button>
      </div>
    </div>
  );
}
