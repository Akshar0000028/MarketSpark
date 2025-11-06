'use client';

import { generateAgent } from '@/ai/flows/generate-agent';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useAppContext } from '@/context/app-provider';
import { useToast } from '@/hooks/use-toast';
import { AIAgent } from '@/lib/types';
import { ArrowLeft, Loader2, Bot, MessageSquare, Edit, Trash2, BadgeCheck, Lightbulb, Wrench, ListChecks } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function Step6AgentGenerator() {
  const { selectedIdea, setCurrentStep, generatedAgent, setGeneratedAgent, addAgent } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();


  useEffect(() => {
    if (selectedIdea && !generatedAgent) {
      handleGenerate();
    }
  }, [selectedIdea, generatedAgent]);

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
    setGeneratedAgent(null);
    try {
      const result = await generateAgent(selectedIdea);
      // Add a temporary ID for routing
      const newAgent = { ...result, id: Date.now().toString() };
      setGeneratedAgent(newAgent);
      addAgent(newAgent); // Save to context
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Oh no! Something went wrong.',
        description:
          'There was a problem generating the AI Agent. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChat = () => {
    if (generatedAgent) {
      router.push(`/agent/${generatedAgent.id}`);
    }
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
          <CardTitle>AI Agent Generator</CardTitle>
          <CardDescription>
            An AI Agent based on your idea: <span className="font-semibold">{selectedIdea.title}</span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="mr-2 h-8 w-8 animate-spin" />
              <p>Your new AI Agent is being built...</p>
            </div>
          )}
          {generatedAgent && (
            <Card className="bg-card/50">
              <CardHeader className="text-center">
                <div className="mx-auto bg-primary/10 p-3 rounded-full w-fit">
                    <Bot className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="mt-2">{generatedAgent.agent_name}</CardTitle>
                <CardDescription>{generatedAgent.agent_description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <BadgeCheck className="text-primary h-4 w-4" />
                        <span className="font-semibold">Personality:</span>
                        <span>{generatedAgent.agent_personality}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Lightbulb className="text-primary h-4 w-4" />
                        <span className="font-semibold">Main Goal:</span>
                        <span>{generatedAgent.main_goal}</span>
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2"><ListChecks className="text-primary h-4 w-4"/> Core Capabilities</h4>
                    <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                        {generatedAgent.core_capabilities.map((cap, i) => <li key={i}>{cap}</li>)}
                    </ul>
                </div>
                
                <div>
                    <h4 className="font-semibold mb-2 flex items-center gap-2"><Wrench className="text-primary h-4 w-4"/> Suggested Tools</h4>
                     <ul className="list-disc list-inside text-muted-foreground space-y-1 text-sm">
                        {generatedAgent.suggested_tools.map((tool, i) => <li key={i}>{tool}</li>)}
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-2">Example Prompts</h4>
                    <div className="space-y-2 text-sm">
                        {generatedAgent.example_prompts.map((prompt, i) => (
                            <p key={i} className="p-2 bg-muted rounded-md text-muted-foreground">" {prompt} "</p>
                        ))}
                    </div>
                </div>

              </CardContent>
              <CardFooter className="flex justify-end gap-2">
                  <Button variant="outline" onClick={handleChat}>
                      <MessageSquare className="mr-2"/>
                      Chat with Agent
                  </Button>
                  <Button variant="outline" disabled>
                      <Edit className="mr-2"/>
                      Edit Agent
                  </Button>
                   <Button variant="destructive" disabled>
                      <Trash2 className="mr-2"/>
                      Delete
                  </Button>
              </CardFooter>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
