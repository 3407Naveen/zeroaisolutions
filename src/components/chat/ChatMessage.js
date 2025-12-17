import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const ChatMessage = ({ message, onQuickReply }) => {
    return (_jsx("div", { className: `flex ${message.isUser ? 'justify-end' : 'justify-start'} mb-4`, children: _jsxs("div", { className: `max-w-[280px] px-4 py-2 rounded-lg ${message.isUser
                ? 'bg-blue-500 text-white rounded-br-sm'
                : 'bg-gray-100 text-gray-800 rounded-bl-sm'}`, children: [_jsx("p", { className: "text-sm leading-relaxed", children: message.text }), message.quickReplies && message.quickReplies.length > 0 && (_jsx("div", { className: "mt-3 flex flex-wrap gap-2", children: message.quickReplies.map((reply, index) => (_jsx("button", { onClick: () => onQuickReply(reply), className: "px-3 py-1 text-xs bg-white border border-gray-200 rounded-full hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 transition-colors", "aria-label": `Quick reply: ${reply}`, children: reply }, index))) }))] }) }));
};
