import { useCallback, useState } from 'react';
import { assistantsData } from '../data/assistantsData';
import {
  sendMessageToAzureAgent,
  type AgentSessionThreads,
} from '../services/azureAI/azureAgentService';
import type { AssistantRole, ChatMessage } from '../types';

function formatNow(): string {
  return new Date().toLocaleTimeString('es-PE', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function createWelcomeHistory(): Record<AssistantRole, ChatMessage[]> {
  return {
    ventas: [
      {
        id: 'welcome-ventas',
        sender: 'assistant',
        text: assistantsData.ventas.welcomeMessage,
        timestamp: formatNow(),
      },
    ],
    soporte: [
      {
        id: 'welcome-soporte',
        sender: 'assistant',
        text: assistantsData.soporte.welcomeMessage,
        timestamp: formatNow(),
      },
    ],
  };
}

export function useAzureChat() {
  const [selectedRole, setSelectedRole] = useState<AssistantRole | null>(null);
  const [messagesByRole, setMessagesByRole] = useState<Record<AssistantRole, ChatMessage[]>>(
    createWelcomeHistory
  );
  const [threadsByRole, setThreadsByRole] = useState<AgentSessionThreads>({
    ventas: null,
    soporte: null,
  });
  const [isSending, setIsSending] = useState(false);

  const sendMessage = useCallback(
    async (role: AssistantRole, text: string) => {
      const trimmed = text.trim();
      if (!trimmed || isSending) return;

      const userMessage: ChatMessage = {
        id: `usr-${Date.now()}`,
        sender: 'user',
        text: trimmed,
        timestamp: formatNow(),
      };

      setMessagesByRole((prev) => ({
        ...prev,
        [role]: [...prev[role], userMessage],
      }));

      setIsSending(true);
      try {
        const result = await sendMessageToAzureAgent({
          role,
          message: trimmed,
          threadId: threadsByRole[role],
        });

        setThreadsByRole((prev) => ({
          ...prev,
          [role]: result.threadId,
        }));

        const replyMessage: ChatMessage = {
          id: `ai-${Date.now()}`,
          sender: 'assistant',
          text: result.reply,
          timestamp: formatNow(),
        };

        setMessagesByRole((prev) => ({
          ...prev,
          [role]: [...prev[role], replyMessage],
        }));
      } catch (err) {
        const errorText =
          err instanceof Error
            ? err.message
            : 'No fue posible establecer comunicación con Azure AI Foundry.';

        const errorMessage: ChatMessage = {
          id: `err-${Date.now()}`,
          sender: 'system',
          text: errorText,
          timestamp: formatNow(),
          isError: true,
        };

        setMessagesByRole((prev) => ({
          ...prev,
          [role]: [...prev[role], errorMessage],
        }));
      } finally {
        setIsSending(false);
      }
    },
    [isSending, threadsByRole]
  );

  return {
    selectedRole,
    setSelectedRole,
    messagesByRole,
    isSending,
    sendMessage,
  };
}
