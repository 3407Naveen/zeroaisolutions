import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ArrowRight, Sparkles, Brain, Zap, Users, Award, Globe } from 'lucide-react';
const HomePage = ({ onNavigate, onAuthClick }) => {
    const features = [
        {
            icon: Brain,
            title: 'AI-Driven Innovation',
            description: 'Cutting-edge artificial intelligence solutions that transform ideas into reality'
        },
        {
            icon: Zap,
            title: 'Real-time IoT Integration',
            description: 'Seamless connectivity between devices and intelligent systems'
        },
        {
            icon: Users,
            title: 'Educational Ecosystem',
            description: 'Comprehensive learning platform for AI enthusiasts and professionals'
        },
        {
            icon: Award,
            title: 'Hackathon Universe',
            description: 'Participate in innovative challenges and showcase your skills'
        }
    ];
    const stats = [
        { number: '10+', label: 'Active Users' },
        { number: '3+', label: 'AI Models' },
        { number: '0', label: 'Hackathons' },
        { number: '1+', label: 'Countries' }
    ];
    return (_jsxs("div", { className: "min-h-screen", children: [_jsxs("section", { className: "relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white", children: [_jsxs("div", { className: "absolute inset-0", children: [_jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-blue-900/50 to-transparent" }), _jsxs("div", { className: "absolute top-0 left-0 w-full h-full", children: [_jsx("div", { className: "absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full opacity-10 blur-3xl animate-pulse" }), _jsx("div", { className: "absolute bottom-20 right-10 w-96 h-96 bg-indigo-500 rounded-full opacity-10 blur-3xl animate-pulse", style: { animationDelay: '1s' } })] })] }), _jsx("div", { className: "relative max-w-7xl mx-auto px-6 py-24", children: _jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [_jsxs("div", { className: "space-y-8", children: [_jsxs("div", { className: "flex items-center space-x-2", children: [_jsx(Sparkles, { className: "w-6 h-6 text-blue-300" }), _jsx("span", { className: "text-blue-300 font-medium", children: "Next-Generation AI Platform" })] }), _jsxs("h1", { className: "text-5xl lg:text-7xl font-bold leading-tight", children: ["Welcome to", _jsx("span", { className: "block bg-gradient-to-r from-blue-300 to-white bg-clip-text text-transparent", children: "Zero AI Solution" })] }), _jsx("p", { className: "text-xl text-blue-100 leading-relaxed", children: "Empowering individuals, enterprises, and developers with accessible AI solutions, real-time IoT integration, and an educational ecosystem to fuel the future of intelligent technologies." }), _jsxs("div", { className: "flex flex-col sm:flex-row gap-4", children: [_jsxs("button", { onClick: () => onAuthClick('signup'), className: "px-8 py-4 bg-white text-blue-900 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200 transform hover:scale-105 shadow-lg", children: ["Get Started", _jsx(ArrowRight, { className: "w-5 h-5 ml-2 inline" })] }), _jsx("button", { onClick: () => onNavigate('about'), className: "px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all duration-200", children: "Learn More" })] })] }), _jsx("div", { className: "relative", children: _jsxs("div", { className: "relative z-10 bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20", children: [_jsx(Globe, { className: "w-16 h-16 text-blue-300 mb-4 mx-auto animate-spin", style: { animationDuration: '10s' } }), _jsx("h3", { className: "text-2xl font-bold text-center mb-4", children: "AI-Powered Future" }), _jsx("p", { className: "text-blue-100 text-center", children: "Experience the next generation of intelligent technology" })] }) })] }) })] }), _jsx("section", { className: "py-20 bg-white", children: _jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl font-bold text-gray-900 mb-4", children: "Innovative AI Solutions" }), _jsx("p", { className: "text-xl text-gray-600 max-w-3xl mx-auto", children: "Discover our comprehensive suite of AI-powered tools and services designed to accelerate innovation" })] }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-8", children: features.map((feature, index) => {
                                const Icon = feature.icon;
                                return (_jsxs("div", { className: "group p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2", children: [_jsx("div", { className: "w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-700 transition-colors", children: _jsx(Icon, { className: "w-6 h-6 text-white" }) }), _jsx("h3", { className: "text-xl font-bold text-gray-900 mb-2", children: feature.title }), _jsx("p", { className: "text-gray-600", children: feature.description })] }, index));
                            }) })] }) }), _jsx("section", { className: "py-20 bg-gray-50", children: _jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [_jsx("div", { className: "text-center mb-16", children: _jsx("h2", { className: "text-4xl font-bold text-gray-900 mb-4", children: "Trusted by Innovation Leaders" }) }), _jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-8", children: stats.map((stat, index) => (_jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-5xl font-bold text-blue-600 mb-2", children: stat.number }), _jsx("div", { className: "text-gray-600 font-medium", children: stat.label })] }, index))) })] }) }), _jsx("section", { className: "py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white", children: _jsxs("div", { className: "max-w-4xl mx-auto text-center px-6", children: [_jsx("h2", { className: "text-4xl font-bold mb-4", children: "Ready to Build the Future?" }), _jsx("p", { className: "text-xl mb-8 text-blue-100", children: "Join thousands of innovators already using Zero AI Solution to transform their ideas into reality" }), _jsxs("button", { onClick: () => onNavigate('products'), className: "px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200 transform hover:scale-105 shadow-lg", children: ["Start Your Journey", _jsx(ArrowRight, { className: "w-5 h-5 ml-2 inline" })] })] }) })] }));
};
export default HomePage;
