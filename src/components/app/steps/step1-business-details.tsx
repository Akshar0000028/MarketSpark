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
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { generateMarketingIdeas } from '@/ai/flows/generate-marketing-ideas';
import { useAppContext } from '@/context/app-provider';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { BusinessDetails } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  industry: z.string().min(2, 'Industry is required.'),
  targetAudience: z.string().min(2, 'Target audience is required.'),
  brandVoice: z.string().min(2, 'Brand voice is required.'),
});

export function Step1BusinessDetails() {
  const { setBusinessDetails, setMarketingIdeas, setCurrentStep } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      industry: '',
      targetAudience: '',
      brandVoice: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setBusinessDetails(values);
    try {
      const ideas = await generateMarketingIdeas(values as BusinessDetails);
      setMarketingIdeas(ideas);
      setCurrentStep('ideas');
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description:
          'There was a problem generating ideas. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Tell Us About Your Business</CardTitle>
          <CardDescription>
            Provide some details so we can generate tailored marketing ideas for
            you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="industry"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Industry</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Sustainable Fashion"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      What industry is your business in?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="targetAudience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Target Audience</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., Eco-conscious millennials"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Who are you trying to reach?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="brandVoice"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Brand Voice</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Playful and witty" {...field} />
                    </FormControl>
                    <FormDescription>
                      What is your brand's personality?
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Generate Marketing Ideas
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
