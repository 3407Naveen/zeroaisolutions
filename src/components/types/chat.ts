export interface ChatMessage {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  quickReplies?: string[];
}

export interface ChatSession {
  messages: ChatMessage[];
  isOpen: boolean;
  hasInteracted: boolean;
}

export interface AnalyticsEvent {
  type: 'chat_open' | 'chat_close' | 'message_send' | 'message_receive' | 'quick_reply_click' | 'faq_click';
  data?: Record<string, any>;
}