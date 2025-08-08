import React from 'react';
import type { Message as MessageType } from '../types';
import { FileText, Image, Video, Music, Trash2 } from 'lucide-react';

interface MessageProps {
  message: MessageType;
  onDelete?: (messageId: string) => void;
}

export const Message: React.FC<MessageProps> = ({ message, onDelete }) => {
  const isUser = message.role === 'user';

  const getAttachmentIcon = (type: string) => {
    switch (type) {
      case 'image':
        return <Image className="w-4 h-4" />;
      case 'video':
        return <Video className="w-4 h-4" />;
      case 'audio':
        return <Music className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 group`}>
      <div className={`message-bubble ${isUser ? 'user-message' : 'bot-message'} relative`}>
        {message.isLoading ? (
          <div className="typing-indicator">
            <div className="typing-dot" style={{ animationDelay: '0ms' }}></div>
            <div className="typing-dot" style={{ animationDelay: '150ms' }}></div>
            <div className="typing-dot" style={{ animationDelay: '300ms' }}></div>
            <span className="ml-2 text-sm text-gray-500">Thinking...</span>
          </div>
        ) : (
          <>
            <div className="whitespace-pre-wrap">{message.content}</div>
            
            {message.attachments && message.attachments.length > 0 && (
              <div className="mt-2 space-y-2">
                {message.attachments.map((attachment) => (
                  <div
                    key={attachment.id}
                    className="flex items-center space-x-2 p-2 bg-black/10 rounded-lg"
                  >
                    {getAttachmentIcon(attachment.type)}
                    <span className="text-sm truncate">{attachment.name}</span>
                    <span className="text-xs text-gray-500">
                      ({Math.round(attachment.size / 1024)} KB)
                    </span>
                  </div>
                ))}
              </div>
            )}
            
            <div className="mt-1 text-xs opacity-70">
              {message.timestamp.toLocaleTimeString()}
            </div>
          </>
        )}
        
        {onDelete && !message.isLoading && (
          <button
            onClick={() => onDelete(message.id)}
            className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 bg-red-500 text-white rounded-full p-1 transition-opacity"
            title="Delete message"
          >
            <Trash2 className="w-3 h-3" />
          </button>
        )}
      </div>
    </div>
  );
};
