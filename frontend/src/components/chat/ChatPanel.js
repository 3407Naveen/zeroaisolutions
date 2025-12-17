import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useRef, useEffect } from 'react';
import { X, Send, Loader2, MessageCircle } from 'lucide-react';
import { ChatMessage } from './ChatMessage';
import { chatService } from '../services/chatService';
import { analytics } from '../services/analytics';
export const ChatPanel = ({ isOpen, onClose, messages, onNewMessage, }) => {
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    const panelRef = useRef(null);
    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => { var _a; return (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.focus(); }, 100);
        }
    }, [isOpen]);
    useEffect(() => {
        var _a;
        (_a = messagesEndRef.current) === null || _a === void 0 ? void 0 : _a.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        const handleClickOutside = (e) => {
            if (panelRef.current && !panelRef.current.contains(e.target) && isOpen) {
                onClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);
    const sendMessage = async (text) => {
        if (!text.trim())
            return;
        const userMessage = {
            id: Date.now().toString(),
            text: text.trim(),
            isUser: true,
            timestamp: new Date(),
        };
        onNewMessage(userMessage);
        setInputValue('');
        setIsTyping(true);
        analytics.track({ type: 'message_send', data: { message: text } });
        try {
            const botMessage = await chatService.processMessage(text);
            onNewMessage(botMessage);
            analytics.track({ type: 'message_receive', data: { response: botMessage.text } });
        }
        catch (error) {
            const errorMessage = {
                id: (Date.now() + 1).toString(),
                text: 'Sorry, I encountered an error. Please try again.',
                isUser: false,
                timestamp: new Date(),
            };
            onNewMessage(errorMessage);
        }
        finally {
            setIsTyping(false);
        }
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        sendMessage(inputValue);
    };
    const handleQuickReply = (reply) => {
        analytics.track({ type: 'quick_reply_click', data: { reply } });
        sendMessage(reply);
    };
    if (!isOpen)
        return null;
    return (_jsxs("div", { ref: panelRef, className: "fixed bottom-4 right-4 md:right-6 w-full max-w-sm md:w-96 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 animate-in slide-in-from-bottom-2 duration-200", role: "dialog", "aria-labelledby": "chat-title", "aria-modal": "true", children: [_jsxs("div", { className: "flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-lg", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(MessageCircle, { className: "w-5 h-5 text-white" }), _jsx("h2", { id: "chat-title", className: "text-white font-medium", children: "ZeroAI Assistant" })] }), _jsx("button", { onClick: onClose, className: "text-white hover:bg-white/20 rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-white/50 transition-colors", "aria-label": "Close chat", children: _jsx(X, { className: "w-5 h-5" }) })] }), _jsxs("div", { className: "h-80 overflow-y-auto p-4 space-y-2", children: [messages.length === 0 && (_jsxs("div", { className: "text-center py-8", children: [_jsx(MessageCircle, { className: "w-12 h-12 text-gray-300 mx-auto mb-3" }), _jsx("p", { className: "text-gray-500 text-sm", children: "Hi! I'm here to help you learn about ZeroAI. What would you like to know?" })] })), messages.map((message) => (_jsx(ChatMessage, { message: message, onQuickReply: handleQuickReply }, message.id))), isTyping && (_jsx("div", { className: "flex justify-start mb-4", children: _jsxs("div", { className: "bg-gray-100 rounded-lg rounded-bl-sm px-4 py-2 flex items-center gap-2", children: [_jsx(Loader2, { className: "w-4 h-4 animate-spin text-gray-500" }), _jsx("span", { className: "text-sm text-gray-500", children: "Thinking..." })] }) })), _jsx("div", { ref: messagesEndRef })] }), _jsx("div", { className: "p-4 border-t border-gray-200", children: _jsxs("form", { onSubmit: handleSubmit, className: "flex gap-2", children: [_jsx("input", { ref: inputRef, type: "text", value: inputValue, onChange: (e) => setInputValue(e.target.value), placeholder: "Ask about ZeroAI...", className: "flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm", disabled: isTyping, maxLength: 500, "aria-label": "Type your message" }), _jsx("button", { type: "submit", disabled: !inputValue.trim() || isTyping, className: "bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors", "aria-label": "Send message", children: _jsx(Send, { className: "w-4 h-4" }) })] }) })] }));
};
