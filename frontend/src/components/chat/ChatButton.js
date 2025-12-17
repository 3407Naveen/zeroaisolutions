import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { MessageCircle } from 'lucide-react';
export const ChatButton = ({ onClick, hasNewMessage = false }) => {
    return (_jsxs("button", { onClick: onClick, className: "fixed bottom-4 right-4 md:right-6 lg:bottom-6 lg:right-8 w-14 h-14 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-full shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-all duration-200 transform hover:scale-105 z-40 animate-in slide-in-from-bottom-2", "aria-label": "Open chat assistant", role: "button", children: [_jsx(MessageCircle, { className: "w-6 h-6 mx-auto" }), hasNewMessage && (_jsx("div", { className: "absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse", children: _jsx("span", { className: "sr-only", children: "New message" }) }))] }));
};
