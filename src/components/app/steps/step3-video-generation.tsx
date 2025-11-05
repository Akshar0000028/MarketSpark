'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { RefineMarketingIdeaInput } from '@/lib/types';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  additionalInstructions: z.string().optional(),
});

type Step3Props = {
  selectedIdea: string;
  onSubmit: (data: { additionalInstructions: string }) => void;
  onBack: () => void;
  isLoading: boolean;
};

export function Step3VideoGeneration({ selectedIdea, onSubmit, onBack, isLoading }: Step3Props) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      additionalInstructions: '',
    },
  });

  if (isLoading) {
    return (
        <Card className="max-w-2xl mx-auto text-center">
            <CardHeader>
                <CardTitle>Creating Your Video...</CardTitle>
                <CardDescription>Our AI is working its magic. This can take up to a minute.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center space-y-4 p-12">
                <Loader2 className="h-16 w-16 animate-spin text-primary" />
                <p className="font-semibold text-muted-foreground">Hang tight, awesome content is on its way!</p>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Refine & Generate</CardTitle>
        <CardDescription>
          Add any specific instructions for your video, then let our AI create it.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-6 p-4 bg-primary/10 rounded-lg">
            <p className="font-semibold text-primary">Selected Idea:</p>
            <p className="text-sm text-foreground/80">{selectedIdea}</p>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="additionalInstructions"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Instructions (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'Use upbeat, electronic music.' or 'Add a text overlay that says 'Limited Time Offer!'"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Guide the AI on visuals, text, music, or overall tone.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className='flex gap-4'>
            <Button variant="outline" onClick={onBack} className="w-full">
              Choose a Different Idea
            </Button>
            <Button type="submit" disabled={isLoading} className="w-full bg-accent hover:bg-accent/90">
                Generate Video
            </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
