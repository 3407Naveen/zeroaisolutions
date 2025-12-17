import React, { useState, useEffect } from 'react';
import { ChatPanel } from './ChatPanel';
import { ChatButton } from './ChatButton';
import { ChatSession, ChatMessage } from '../types/chat';
import { analytics } from '../services/analytics';

const STORAGE_KEY = 'zeroai-chat-session';

export const ChatWidget: React.FC = () => {
  const [session, setSession] = useState<ChatSession>({
    messages: [],
    isOpen: false,
    hasInteracted: false,
  });

  // Load session from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsedSession = JSON.parse(saved);
        // Convert timestamp strings back to Date objects
        parsedSession.messages = parsedSession.messages.map((msg: any) => ({
          ...msg,
          timestamp: new Date(msg.timestamp),
        }));
        setSession(parsedSession);
      }
    } catch (error) {
      console.warn('Failed to load chat session:', error);
    }
  }, []);

  // Save session to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch (error) {
      console.warn('Failed to save chat session:', error);
    }
  }, [session]);

  const openChat = () => {
    setSession(prev => ({ ...prev, isOpen: true, hasInteracted: true }));
    analytics.track({ type: 'chat_open' });
  };

  const closeChat = () => {
    setSession(prev => ({ ...prev, isOpen: false }));
    analytics.track({ type: 'chat_close' });
  };

  const addMessage = (message: ChatMessage) => {
    setSession(prev => ({
      ...prev,
      messages: [...prev.messages, message],
    }));
  };

  return (
    <>
      {!session.isOpen && <ChatButton onClick={openChat} />}
      <ChatPanel
        isOpen={session.isOpen}
        onClose={closeChat}
        messages={session.messages}
        onNewMessage={addMessage}
      />
    </>
  );
};