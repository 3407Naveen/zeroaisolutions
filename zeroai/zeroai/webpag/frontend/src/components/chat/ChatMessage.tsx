import React from 'react';
import { ChatMessage as ChatMessageType } from '../types/chat';
import { ExternalLink } from 'lucide-react';

interface ChatMessageProps {
  message: ChatMessageType;
  onQuickReply: (reply: string) => void;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, onQuickReply }) => {
  return (
    <div className={`flex ${message.isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div
        className={`max-w-[280px] px-4 py-2 rounded-lg ${
          message.isUser
            ? 'bg-blue-500 text-white rounded-br-sm'
            : 'bg-gray-100 text-gray-800 rounded-bl-sm'
        }`}
      >
        <p className="text-sm leading-relaxed">{message.text}</p>
        
        {message.quickReplies && message.quickReplies.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {message.quickReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => onQuickReply(reply)}
                className="px-3 py-1 text-xs bg-white border border-gray-200 rounded-full hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-colors"
                aria-label={`Quick reply: ${reply}`}
              >
                {reply}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};