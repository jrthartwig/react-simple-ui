import React from 'react';
import { ChatMessages } from './ChatMessages';
import { MessageInput } from './MessageInput';
import { useChat } from '../hooks/useChat';
import { Trash2, AlertCircle } from 'lucide-react';

interface ChatInterfaceProps {
  className?: string;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ className = '' }) => {
  const {
    messages,
    isLoading,
    error,
    sendMessage,
    clearMessages,
    deleteMessage,
    isConfigured,
  } = useChat();

  if (!isConfigured) {
    return (
      <div className={`flex flex-col h-screen ${className}`}>
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center max-w-md">
            <AlertCircle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold mb-4">Configuration Required</h2>
            <p className="text-gray-600 mb-6">
              To use this chat interface, you need to configure your Azure services.
              Please set up your environment variables:
            </p>
            <div className="text-left bg-gray-100 p-4 rounded-lg text-sm font-mono">
              <div>VITE_AZURE_FUNCTION_APP_URL</div>
              <div className="text-gray-500 text-xs mb-2">or</div>
              <div>VITE_AZURE_OPENAI_ENDPOINT</div>
              <div>VITE_AZURE_OPENAI_API_KEY</div>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Create a <code>.env.local</code> file in the project root with these variables.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col h-screen bg-chat-bg ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b bg-white shadow-sm">
        <div>
          <h1 className="text-xl font-semibold text-gray-800">AI Chat Assistant</h1>
          <p className="text-sm text-gray-500">Multimodal RAG-powered conversation</p>
        </div>
        
        {messages.length > 0 && (
          <button
            onClick={clearMessages}
            disabled={isLoading}
            className="flex items-center space-x-2 px-3 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear Chat</span>
          </button>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 m-4 rounded">
          <div className="flex">
            <AlertCircle className="w-5 h-5 text-red-400 mr-2 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-medium text-red-800">Error</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Chat Messages */}
      <ChatMessages
        messages={messages}
        onDeleteMessage={deleteMessage}
      />

      {/* Message Input */}
      <MessageInput
        onSendMessage={sendMessage}
        disabled={isLoading}
        placeholder={isLoading ? 'Please wait...' : 'Type your message or attach files...'}
      />
    </div>
  );
};
