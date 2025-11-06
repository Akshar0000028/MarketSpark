'use client';

import React from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { Step1BusinessDetails } from './steps/step1-business-details';
import { Step2IdeaSelection } from './steps/step2-idea-selection';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BotMessageSquare, FolderKanban } from 'lucide-react';
import { IdeaIcon } from '@/components/icons';
import { useAppContext } from '@/context/app-provider';
import { AITools } from './ai-tools';

export function MainPage() {
  const {
    businessDetails,
    marketingIdeas,
    handleDetailsSubmit,
    isGeneratingIdeas,
    setSelectedIdea,
  } = useAppContext();

  return (
    <SidebarProvider>
      <Sidebar variant="inset" collapsible="icon">
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent></SidebarContent>
      </Sidebar>
      <SidebarInset>
        <main className="flex-1 p-4 md:p-8 overflow-auto">
          <Tabs defaultValue="generate-ideas" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto">
              <TabsTrigger value="generate-ideas">
                <IdeaIcon className="mr-2" />
                Generate Ideas
              </TabsTrigger>
              <TabsTrigger value="ai-tools">
                <BotMessageSquare className="mr-2" />
                AI Tools
              </TabsTrigger>
              <TabsTrigger value="my-projects" disabled>
                <FolderKanban className="mr-2" />
                My Projects
              </TabsTrigger>
            </TabsList>

            <TabsContent value="generate-ideas" className="pt-6">
              {!marketingIdeas || marketingIdeas.length === 0 ? (
                <Step1BusinessDetails
                  onSubmit={handleDetailsSubmit}
                  isLoading={isGeneratingIdeas}
                  defaultValues={businessDetails ?? undefined}
                />
              ) : (
                <Step2IdeaSelection
                  ideas={marketingIdeas}
                  onSelect={(idea) => setSelectedIdea(idea)}
                  onBack={() => handleDetailsSubmit(businessDetails, true)} // Resets ideas
                />
              )}
            </TabsContent>
            
            <TabsContent value="ai-tools" className="pt-6">
              <AITools />
            </TabsContent>

            <TabsContent value="my-projects" className="pt-6">
                <div className="text-center text-muted-foreground">
                    <p>This feature is coming soon!</p>
                </div>
            </TabsContent>
          </Tabs>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
