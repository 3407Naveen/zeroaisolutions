import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { ChatPanel } from './ChatPanel';
import { ChatButton } from './ChatButton';
import { analytics } from '../services/analytics';
const STORAGE_KEY = 'zeroai-chat-session';
export const ChatWidget = () => {
    const [session, setSession] = useState({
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
                parsedSession.messages = parsedSession.messages.map((msg) => (Object.assign(Object.assign({}, msg), { timestamp: new Date(msg.timestamp) })));
                setSession(parsedSession);
            }
        }
        catch (error) {
            console.warn('Failed to load chat session:', error);
        }
    }, []);
    // Save session to localStorage whenever it changes
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
        }
        catch (error) {
            console.warn('Failed to save chat session:', error);
        }
    }, [session]);
    const openChat = () => {
        setSession(prev => (Object.assign(Object.assign({}, prev), { isOpen: true, hasInteracted: true })));
        analytics.track({ type: 'chat_open' });
    };
    const closeChat = () => {
        setSession(prev => (Object.assign(Object.assign({}, prev), { isOpen: false })));
        analytics.track({ type: 'chat_close' });
    };
    const addMessage = (message) => {
        setSession(prev => (Object.assign(Object.assign({}, prev), { messages: [...prev.messages, message] })));
    };
    return (_jsxs(_Fragment, { children: [!session.isOpen && _jsx(ChatButton, { onClick: openChat }), _jsx(ChatPanel, { isOpen: session.isOpen, onClose: closeChat, messages: session.messages, onNewMessage: addMessage })] }));
};
