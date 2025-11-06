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
import { generateCaptionAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Copy, Check, Instagram, Linkedin } from 'lucide-react';
import { Twitter as TwitterIcon } from 'lucide-react'; // Renamed to avoid conflict

const formSchema = z.object({
  platform: z.enum(['Instagram', 'LinkedIn', 'Twitter (X)']),
  tone: z.enum(['Friendly', 'Professional', 'Fun']),
});

export function CaptionGenerator() {
  const { selectedIdea } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);
  const [generatedCaption, setGeneratedCaption] = useState('');
  const [wasCopied, setWasCopied] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      platform: 'Instagram',
      tone: 'Friendly',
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
    setGeneratedCaption('');
    try {
      const caption = await generateCaptionAction({
        marketingIdea: selectedIdea,
        ...values,
      });
      setGeneratedCaption(caption);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Caption Generation Failed',
        description:
          error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedCaption);
    setWasCopied(true);
    setTimeout(() => setWasCopied(false), 2000);
  };

  const platformIcons = {
    'Instagram': <Instagram className="h-5 w-5" />,
    'LinkedIn': <Linkedin className="h-5 w-5" />,
    'Twitter (X)': <TwitterIcon className="h-5 w-5" />,
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI Content & Caption Generator</CardTitle>
        <CardDescription>
          Generate ready-to-post social media captions with emojis and hashtags.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="platform"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Platform</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a platform" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Instagram">Instagram</SelectItem>
                        <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                        <SelectItem value="Twitter (X)">Twitter (X)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
                        <SelectItem value="Friendly">Friendly</SelectItem>
                        <SelectItem value="Professional">Professional</SelectItem>
                        <SelectItem value="Fun">Fun</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                'Generate Caption'
              )}
            </Button>
          </form>
        </Form>

        {(isLoading || generatedCaption) && (
          <div className="mt-6">
            <div className="relative rounded-lg border bg-muted/30 p-4">
              {isLoading && (
                 <div className="space-y-2 animate-pulse">
                    <div className="h-4 bg-muted-foreground/10 rounded w-3/4"></div>
                    <div className="h-4 bg-muted-foreground/10 rounded w-full"></div>
                    <div className="h-4 bg-muted-foreground/10 rounded w-5/6"></div>
                    <div className="h-4 bg-muted-foreground/10 rounded w-1/2"></div>
                </div>
              )}
              {generatedCaption && (
                <>
                <div className="absolute -top-3 -left-3 bg-card p-2 rounded-full border shadow-sm">
                    {platformIcons[form.getValues('platform')]}
                </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 h-7 w-7"
                    onClick={handleCopy}
                  >
                    {wasCopied ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                  <p className="text-sm whitespace-pre-wrap font-mono">{generatedCaption}</p>
                </>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
