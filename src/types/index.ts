export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  attachments?: Attachment[];
  isLoading?: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  type: 'image' | 'document' | 'audio' | 'video';
  url: string;
  size: number;
  mimeType: string;
}

export interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface AzureConfig {
  openaiEndpoint: string;
  openaiApiKey: string;
  searchEndpoint: string;
  searchApiKey: string;
  storageConnectionString: string;
  functionAppUrl: string;
}

export interface RAGResponse {
  answer: string;
  sources: SearchResult[];
  confidence: number;
}

export interface SearchResult {
  title: string;
  content: string;
  url?: string;
  score: number;
  metadata?: Record<string, any>;
}
