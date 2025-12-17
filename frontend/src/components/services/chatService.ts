import { ChatSession, ChatMessage } from '../types/chat';



interface KnowledgeItem {
  keywords: string[];
  answer: string;
  action?: {
    text: string;
    url: string;
  };
  quickReplies?: string[];
}

const zeroAIKnowledge: KnowledgeItem[] = [
  {
    keywords: ['what is', 'about', 'zeroai', 'platform', 'company'],
    answer: 'ZeroAI is an advanced AI platform that makes artificial intelligence accessible to everyone. We provide cutting-edge AI tools and solutions for businesses and developers.',
    action: { text: 'Learn more', url: 'https://zeroai.com/about' },
    quickReplies: ['Pricing', 'Features', 'Get started']
  },
  {
    keywords: ['pricing', 'cost', 'plans', 'subscription'],
    answer: 'ZeroAI offers flexible pricing plans starting with a free tier. Our paid plans provide enhanced features, higher usage limits, and priority support.',
    action: { text: 'View pricing', url: 'https://zeroai.com/pricing' },
    quickReplies: ['Free tier', 'Enterprise', 'API access']
  },
  {
    keywords: ['features', 'capabilities', 'what can', 'tools'],
    answer: 'ZeroAI provides AI-powered text generation, image analysis, data processing, and automation tools. Our platform includes APIs, web interface, and integration options.',
    action: { text: 'Explore features', url: 'https://zeroai.com/features' },
    quickReplies: ['API docs', 'Examples', 'Integrations']
  },
  {
    keywords: ['api', 'integration', 'developer', 'docs'],
    answer: 'Our comprehensive API allows seamless integration with your applications. Complete documentation, SDKs, and code examples are available for developers.',
    action: { text: 'API Documentation', url: 'https://zeroai.com/docs' },
    quickReplies: ['Quick start', 'Authentication', 'Rate limits']
  },
  {
    keywords: ['support', 'help', 'contact', 'assistance'],
    answer: 'Our support team is here to help! You can reach us through live chat, email, or our help center. Enterprise customers get priority support.',
    action: { text: 'Get help', url: 'https://zeroai.com/support' },
    quickReplies: ['Live chat', 'Submit ticket', 'Community']
  },
  {
    keywords: ['started', 'begin', 'getting started', 'how to start'],
    answer: 'Getting started with ZeroAI is easy! Sign up for a free account, explore our tutorials, and start building with our intuitive tools and APIs.',
    action: { text: 'Get started', url: 'https://zeroai.com/signup' },
    quickReplies: ['Create account', 'View tutorials', 'Try demo']
  }
];

const fallbackFAQ = [
  'What is ZeroAI?',
  'How much does it cost?',
  'What features are available?',
  'How do I get started?',
  'Where can I get support?'
];

class ChatService {
  private getResponse(message: string): { answer: string; action?: { text: string; url: string }; quickReplies?: string[] } {
    const lowerMessage = message.toLowerCase();
    
    // Find matching knowledge item
    const match = zeroAIKnowledge.find(item =>
      item.keywords.some(keyword => lowerMessage.includes(keyword))
    );
    
    if (match) {
      return {
        answer: match.answer,
        action: match.action,
        quickReplies: match.quickReplies
      };
    }
    
    // Fallback response
    return {
      answer: 'I\'d be happy to help you learn more about ZeroAI! Here are some common questions I can answer:',
      quickReplies: fallbackFAQ
    };
  }

  async processMessage(message: string): Promise<ChatMessage> {
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
    
    const response = this.getResponse(message);
    
    return {
      id: Date.now().toString(),
      text: response.answer,
      isUser: false,
      timestamp: new Date(),
      quickReplies: response.quickReplies
    };
  }
}

export const chatService = new ChatService();