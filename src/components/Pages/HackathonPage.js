import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import HackathonCard from '../HackathonCard';
function HackathonPage() {
    const [email, setEmail] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (email) {
            alert(`Thank you! We'll notify you at ${email} when the app launches.`);
            setEmail('');
        }
    };
    const upcomingHackathons = [
        {
            title: "AI Innovation Challenge 2025",
            date: "March 15-16, 2025",
            location: "New Prince Shri Bhavani College",
            status: "upcoming",
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
        },
    ];
    return (_jsxs("div", { className: "min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-x-hidden", children: [_jsx("header", { className: "p-6 border-b border-white/5 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50", children: _jsxs("div", { className: "max-w-7xl mx-auto flex justify-between items-center", children: [_jsx("span", { className: "text-xl font-bold bg-gradient-to-r from-blue-400 to-white bg-clip-text text-transparent", children: "ZeroAI Hackathons" }), _jsx("button", { className: "px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-medium transition-colors", children: "Join Community" })] }) }), _jsxs("main", { className: "max-w-7xl mx-auto px-6 py-12 space-y-20", children: [_jsxs("section", { children: [_jsxs("div", { className: "flex items-center gap-4 mb-8", children: [_jsx("h2", { className: "text-3xl md:text-4xl font-bold text-white", children: "\uD83D\uDE80 Upcoming Hackathons" }), _jsx("div", { className: "h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8", children: upcomingHackathons.map((hackathon, index) => (_jsx(HackathonCard, Object.assign({}, hackathon), index))) })] }), _jsxs("section", { className: "relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-white/10 p-8 md:p-12 text-center", children: [_jsx("div", { className: "bg-blue-500/20 blur-[100px] absolute -top-20 -left-20 w-64 h-64 rounded-full" }), _jsx("div", { className: "bg-purple-500/20 blur-[100px] absolute -bottom-20 -right-20 w-64 h-64 rounded-full" }), _jsxs("div", { className: "relative z-10 max-w-2xl mx-auto", children: [_jsx("h2", { className: "text-2xl md:text-3xl font-bold mb-4", children: "Never Miss a Hackathon" }), _jsx("p", { className: "text-gray-300 mb-8", children: "Join our community and get notified about upcoming events, winners, and tech talks." }), _jsxs("form", { onSubmit: handleSubmit, className: "flex flex-col sm:flex-row gap-4 justify-center", children: [_jsx("input", { type: "email", value: email, onChange: (e) => setEmail(e.target.value), placeholder: "Enter your email address", className: "px-6 py-3 bg-gray-950/50 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto min-w-[300px]", required: true }), _jsx("button", { type: "submit", className: "px-8 py-3 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-colors", children: "Notify Me" })] })] })] })] }), _jsx("footer", { className: "border-t border-white/5 mt-20 bg-gray-900", children: _jsxs("div", { className: "max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm", children: [_jsx("div", { children: "\u00A9 2025 Zero AI Solutions. All rights reserved." }), _jsxs("div", { className: "flex gap-6", children: [_jsx("a", { href: "#", className: "hover:text-white transition-colors", children: "Privacy Policy" }), _jsx("a", { href: "#", className: "hover:text-white transition-colors", children: "Terms of Service" }), _jsx("a", { href: "#", className: "hover:text-white transition-colors", children: "Contact Us" })] })] }) })] }));
}
export default HackathonPage;
