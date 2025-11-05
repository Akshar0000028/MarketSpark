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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { GenerateMarketingIdeasInput } from '@/lib/types';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  industry: z.string().min(2, {
    message: 'Industry must be at least 2 characters.',
  }),
  targetAudience: z.string().min(2, {
    message: 'Target audience must be at least 2 characters.',
  }),
  brandVoice: z.string().min(2, {
    message: 'Brand voice must be at least 2 characters.',
  }),
});

type Step1Props = {
  onSubmit: (data: GenerateMarketingIdeasInput) => void;
  isLoading: boolean;
  defaultValues?: GenerateMarketingIdeasInput;
};

export function Step1BusinessDetails({ onSubmit, isLoading, defaultValues }: Step1Props) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: defaultValues || {
      industry: '',
      targetAudience: '',
      brandVoice: '',
    },
  });

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Let's Get to Know Your Business</CardTitle>
        <CardDescription>
          Provide some basic details so our AI can generate personalized marketing ideas.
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
                  <FormLabel>Your Industry</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Sustainable Fashion" {...field} />
                  </FormControl>
                  <FormDescription>What sector does your business operate in?</FormDescription>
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
                    <Input placeholder="e.g., Eco-conscious millennials" {...field} />
                  </FormControl>
                  <FormDescription>Who are you trying to reach?</FormDescription>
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
                    Describe your brand's personality (e.g., professional, quirky, inspiring).
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Ideas...
                </>
              ) : (
                'Generate Marketing Ideas'
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
