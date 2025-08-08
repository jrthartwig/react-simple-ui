import { useState, useCallback } from 'react';
import type { Message, Attachment } from '../types';
import { azureService } from '../services/azureService';

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addMessage = useCallback((message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: crypto.randomUUID(),
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, newMessage]);
    return newMessage;
  }, []);

  const sendMessage = useCallback(async (content: string, attachments?: File[]) => {
    setError(null);
    
    // Add user message
    const userMessage = addMessage({
      content,
      role: 'user',
      attachments: [],
    });

    // Handle file attachments if any
    let processedAttachments: Attachment[] = [];
    if (attachments && attachments.length > 0) {
      try {
        processedAttachments = await Promise.all(
          attachments.map(file => azureService.uploadFile(file))
        );
        
        // Update user message with attachments
        setMessages(prev => 
          prev.map(msg => 
            msg.id === userMessage.id 
              ? { ...msg, attachments: processedAttachments }
              : msg
          )
        );
      } catch (err) {
        console.error('Error uploading files:', err);
        setError('Failed to upload files');
        return;
      }
    }

    // Add loading message for assistant
    const loadingMessage = addMessage({
      content: '',
      role: 'assistant',
      isLoading: true,
    });

    setIsLoading(true);

    try {
      // Send to Azure service
      const response = await azureService.sendMessage(
        content,
        processedAttachments,
        messages
      );

      // Replace loading message with actual response
      setMessages(prev =>
        prev.map(msg =>
          msg.id === loadingMessage.id
            ? {
                ...msg,
                content: response.answer,
                isLoading: false,
              }
            : msg
        )
      );
    } catch (err) {
      console.error('Error sending message:', err);
      setError(err instanceof Error ? err.message : 'Failed to send message');
      
      // Remove loading message on error
      setMessages(prev => prev.filter(msg => msg.id !== loadingMessage.id));
    } finally {
      setIsLoading(false);
    }
  }, [messages, addMessage]);

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  const deleteMessage = useCallback((messageId: string) => {
    setMessages(prev => prev.filter(msg => msg.id !== messageId));
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearMessages,
    deleteMessage,
    isConfigured: azureService.isConfigured(),
  };
};
