'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAppContext } from '@/context/app-provider';
import { useState } from 'react';
import { generateAdCopyAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Copy, Check, Mail, Megaphone } from 'lucide-react';
import type { GenerateAdCopyOutput } from '@/lib/types';
import { Separator } from '@/components/ui/separator';

const formSchema = z.object({
  tone: z.enum(['Persuasive', 'Informative', 'Humorous']),
});

export function AdCopyGenerator() {
  const { selectedIdea } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<GenerateAdCopyOutput | null>(null);
  const [copiedItem, setCopiedItem] = useState<'headline' | 'copy' | 'subject' | 'body' | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      tone: 'Persuasive',
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!selectedIdea) {
      toast({
        variant: 'destructive',
        title: 'No Idea Selected',
        description: 'Please select a marketing idea first.',
      });
      return;
    }

    setIsLoading(true);
    setGeneratedContent(null);
    try {
      const content = await generateAdCopyAction({
        marketingIdea: selectedIdea,
        ...values,
      });
      setGeneratedContent(content);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Content Generation Failed',
        description:
          error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, item: 'headline' | 'copy' | 'subject' | 'body') => {
    navigator.clipboard.writeText(text);
    setCopiedItem(item);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Ad Copy & Email Generator</CardTitle>
        <CardDescription>
          Create high-converting Google Ads and promotional emails in seconds.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="tone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tone</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a tone" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Persuasive">Persuasive</SelectItem>
                      <SelectItem value="Informative">Informative</SelectItem>
                      <SelectItem value="Humorous">Humorous</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Content...
                </>
              ) : (
                'Generate Ad & Email Copy'
              )}
            </Button>
          </form>
        </Form>

        {(isLoading || generatedContent) && (
          <div className="mt-6 space-y-6">
            {isLoading && (
              <div className="space-y-4">
                <div className="space-y-2 animate-pulse">
                    <div className="h-6 bg-muted-foreground/10 rounded w-1/4"></div>
                    <div className="h-4 bg-muted-foreground/10 rounded w-3/4"></div>
                    <div className="h-4 bg-muted-foreground/10 rounded w-full"></div>
                </div>
                <div className="space-y-2 animate-pulse">
                    <div className="h-6 bg-muted-foreground/10 rounded w-1/4"></div>
                    <div className="h-4 bg-muted-foreground/10 rounded w-3/4"></div>
                    <div className="h-4 bg-muted-foreground/10 rounded w-full"></div>
                    <div className="h-4 bg-muted-foreground/10 rounded w-5/6"></div>
                </div>
              </div>
            )}
            {generatedContent && (
              <div className="space-y-6">
                {/* Google Ad Section */}
                <div className="rounded-lg border bg-muted/30 p-4 space-y-4">
                    <div className="flex items-center gap-3">
                        <Megaphone className="h-6 w-6 text-primary" />
                        <h3 className="text-lg font-semibold">Google Ad</h3>
                    </div>
                    <div className='space-y-2'>
                        <p className='text-sm font-semibold text-muted-foreground'>Headline</p>
                        <div className='relative rounded-md bg-background/50 p-3'>
                            <p className="text-sm font-mono">{generatedContent.googleAd.headline}</p>
                            <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-7 w-7" onClick={() => handleCopy(generatedContent.googleAd.headline, 'headline')}>
                                {copiedItem === 'headline' ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>
                    </div>
                     <div className='space-y-2'>
                        <p className='text-sm font-semibold text-muted-foreground'>Ad Copy</p>
                         <div className='relative rounded-md bg-background/50 p-3'>
                            <p className="text-sm font-mono">{generatedContent.googleAd.copy}</p>
                             <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-7 w-7" onClick={() => handleCopy(generatedContent.googleAd.copy, 'copy')}>
                                {copiedItem === 'copy' ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Email Section */}
                <div className="rounded-lg border bg-muted/30 p-4 space-y-4">
                    <div className="flex items-center gap-3">
                        <Mail className="h-6 w-6 text-primary" />
                        <h3 className="text-lg font-semibold">Promotional Email</h3>
                    </div>
                     <div className='space-y-2'>
                        <p className='text-sm font-semibold text-muted-foreground'>Subject</p>
                         <div className='relative rounded-md bg-background/50 p-3'>
                            <p className="text-sm font-mono">{generatedContent.promotionalEmail.subject}</p>
                             <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-7 w-7" onClick={() => handleCopy(generatedContent.promotionalEmail.subject, 'subject')}>
                                {copiedItem === 'subject' ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>
                    </div>
                     <div className='space-y-2'>
                        <p className='text-sm font-semibold text-muted-foreground'>Body</p>
                         <div className='relative rounded-md bg-background/50 p-3'>
                            <p className="text-sm whitespace-pre-wrap font-mono">{generatedContent.promotionalEmail.body}</p>
                             <Button variant="ghost" size="icon" className="absolute top-1 right-1 h-7 w-7" onClick={() => handleCopy(generatedContent.promotionalEmail.body, 'body')}>
                                {copiedItem === 'body' ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>
                    </div>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
