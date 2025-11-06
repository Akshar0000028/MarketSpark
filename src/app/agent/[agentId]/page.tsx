'use client';

import { AppProvider } from '@/context/app-provider';
import { ChatPage } from '@/components/app/chat-page';

export default function AgentChatPage({
  params,
}: {
  params: { agentId: string };
}) {
  return (
    <AppProvider>
      <ChatPage agentId={params.agentId} />
    </AppProvider>
  );
}
