import axios from 'axios';
import type { Message, Attachment, RAGResponse, AzureConfig } from '../types';

class AzureService {
  private config: AzureConfig;

  constructor() {
    this.config = {
      openaiEndpoint: import.meta.env.VITE_AZURE_OPENAI_ENDPOINT || '',
      openaiApiKey: import.meta.env.VITE_AZURE_OPENAI_API_KEY || '',
      searchEndpoint: import.meta.env.VITE_AZURE_SEARCH_ENDPOINT || '',
      searchApiKey: import.meta.env.VITE_AZURE_SEARCH_API_KEY || '',
      storageConnectionString: import.meta.env.VITE_AZURE_STORAGE_CONNECTION_STRING || '',
      functionAppUrl: import.meta.env.VITE_AZURE_FUNCTION_APP_URL || '',
    };
  }

  async sendMessage(message: string, attachments?: Attachment[], conversationHistory?: Message[]): Promise<RAGResponse> {
    try {
      console.log('🚀 Sending message to Azure service:', {
        messageLength: message.length,
        attachmentsCount: attachments?.length || 0,
        historyCount: conversationHistory?.length || 0,
        hasFunctionApp: !!this.config.functionAppUrl,
        hasOpenAI: !!(this.config.openaiEndpoint && this.config.openaiApiKey)
      });

      // Prepare the payload for the Azure Function or OpenAI endpoint
      const payload = {
        message,
        attachments: attachments || [],
        history: conversationHistory?.slice(-10) || [], // Keep last 10 messages for context
        timestamp: new Date().toISOString(),
      };

      // If we have a Function App URL, use that for the RAG flow
      if (this.config.functionAppUrl) {
        console.log('📡 Using Azure Function App endpoint');
        const response = await axios.post(`${this.config.functionAppUrl}/api/chat`, payload, {
          headers: {
            'Content-Type': 'application/json',
          },
        });
        return response.data;
      } else {
        // Fallback to direct OpenAI call (for development/testing)
        console.log('🔄 Falling back to direct Azure OpenAI call');
        return await this.directOpenAICall(message, conversationHistory);
      }
    } catch (error) {
      console.error('💥 Error sending message to Azure service:', {
        error: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : undefined,
        config: {
          hasFunctionApp: !!this.config.functionAppUrl,
          hasOpenAI: !!(this.config.openaiEndpoint && this.config.openaiApiKey),
          endpoint: this.config.openaiEndpoint
        }
      });
      throw new Error(`Failed to get response from Azure service: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private async directOpenAICall(message: string, history?: Message[]): Promise<RAGResponse> {
    try {
      console.log('🔧 Making Azure OpenAI call with config:', {
        endpoint: this.config.openaiEndpoint,
        hasApiKey: !!this.config.openaiApiKey,
        apiKeyLength: this.config.openaiApiKey?.length || 0
      });

      const messages = [
        {
          role: 'system',
          content: 'You are a helpful AI assistant. Provide clear, accurate, and helpful responses.',
        },
        ...(history || []).map(msg => ({
          role: msg.role === 'user' ? 'user' : 'assistant',
          content: msg.content,
        })),
        {
          role: 'user',
          content: message,
        },
      ];

      const requestUrl = `${this.config.openaiEndpoint}/openai/deployments/gpt-4o/chat/completions?api-version=2024-08-01-preview`;
      console.log('📤 Request URL:', requestUrl);

      const response = await axios.post(
        requestUrl,
        {
          messages,
          max_tokens: 800,
          temperature: 0.7,
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'api-key': this.config.openaiApiKey,
          },
        }
      );

      console.log('✅ Azure OpenAI response received:', response.status);
      return {
        answer: response.data.choices[0].message.content,
        sources: [],
        confidence: 0.8,
      };
    } catch (error) {
      console.error('❌ Error calling Azure OpenAI:', {
        message: error instanceof Error ? error.message : 'Unknown error',
        status: (error as any)?.response?.status,
        statusText: (error as any)?.response?.statusText,
        data: (error as any)?.response?.data,
      });
      throw new Error(`Azure OpenAI call failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async uploadFile(file: File): Promise<Attachment> {
    try {
      // This would typically upload to Azure Blob Storage
      // For now, we'll create a mock implementation
      const mockUrl = URL.createObjectURL(file);
      
      const attachment: Attachment = {
        id: crypto.randomUUID(),
        name: file.name,
        type: this.getFileType(file.type),
        url: mockUrl,
        size: file.size,
        mimeType: file.type,
      };

      // TODO: Implement actual Azure Blob Storage upload
      // const uploadResponse = await this.uploadToBlob(file);
      // attachment.url = uploadResponse.url;

      return attachment;
    } catch (error) {
      console.error('Error uploading file:', error);
      throw new Error('Failed to upload file');
    }
  }

  private getFileType(mimeType: string): 'image' | 'document' | 'audio' | 'video' {
    if (mimeType.startsWith('image/')) return 'image';
    if (mimeType.startsWith('audio/')) return 'audio';
    if (mimeType.startsWith('video/')) return 'video';
    return 'document';
  }

  isConfigured(): boolean {
    return !!(this.config.functionAppUrl || (this.config.openaiEndpoint && this.config.openaiApiKey));
  }
}

export const azureService = new AzureService();
