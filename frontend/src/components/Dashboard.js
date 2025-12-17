import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BarChart3, Settings, Database, Wifi, Brain, Shield, TrendingUp } from 'lucide-react';
const Dashboard = () => {
    const Users = ['Alice', 'Bob', 'Charlie'];
    const dashboardCards = [
        { title: 'IoT Panel', icon: Wifi, description: 'Monitor and control your connected devices', color: 'bg-blue-500', stats: '24 Devices Online', link: '#iot-panel' },
        { title: 'AI Lab', icon: Brain, description: 'Experiment with machine learning models', color: 'bg-purple-500', stats: '12 Models Trained', link: '#ai-lab' },
        { title: 'Analytics', icon: BarChart3, description: 'View detailed performance metrics', color: 'bg-green-500', stats: '94% Accuracy Rate', link: '#analytics' },
        { title: 'Settings', icon: Settings, description: 'Configure your account and preferences', color: 'bg-gray-500', stats: 'Last updated 2h ago', link: '#settings' }
    ];
    const recentActivity = [
        { action: 'New IoT device connected', time: '2 minutes ago', icon: Wifi },
        { action: 'Model training completed', time: '15 minutes ago', icon: Brain },
        { action: 'Data backup successful', time: '1 hour ago', icon: Database },
        { action: 'Security scan passed', time: '3 hours ago', icon: Shield },
        { action: 'System performance optimized', time: '6 hours ago', icon: TrendingUp }
    ];
    const quickStats = [
        { label: 'Active Projects', value: '8', change: '+12%', color: 'text-green-600' },
        { label: 'API Calls', value: '24.5K', change: '+8%', color: 'text-blue-600' },
        { label: 'Success Rate', value: '99.2%', change: '+0.3%', color: 'text-emerald-600' },
        { label: 'Uptime', value: '99.9%', change: '0%', color: 'text-gray-600' }
    ];
    return (_jsx("div", { className: "min-h-screen bg-gray-50 py-8", children: _jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [_jsxs("div", { className: "mb-8", children: [_jsx("h2", { className: "text-2xl font-bold mb-2", children: "Users" }), Users.map(user => _jsx("p", { className: "text-gray-700", children: user }, user))] }), _jsxs("div", { className: "mb-8", children: [_jsx("h2", { className: "text-2xl font-bold mb-4", children: "Quick Stats" }), _jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: quickStats.map((stat, index) => (_jsxs("div", { className: "bg-white shadow rounded p-4", children: [_jsx("p", { className: "text-sm text-gray-500", children: stat.label }), _jsx("p", { className: `text-xl font-semibold ${stat.color}`, children: stat.value }), _jsxs("p", { className: "text-xs text-gray-400", children: [stat.change, " change"] })] }, index))) })] }), _jsxs("div", { className: "mb-8", children: [_jsx("h2", { className: "text-2xl font-bold mb-4", children: "Dashboard Features" }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6", children: dashboardCards.map((card, index) => {
                                const Icon = card.icon;
                                return (_jsxs("a", { href: card.link, className: `p-4 rounded shadow text-white ${card.color} hover:opacity-90 transition`, children: [_jsxs("div", { className: "flex items-center mb-2", children: [_jsx(Icon, { className: "w-6 h-6 mr-2" }), _jsx("h3", { className: "text-lg font-semibold", children: card.title })] }), _jsx("p", { className: "text-sm", children: card.description }), _jsx("p", { className: "mt-2 text-xs", children: card.stats })] }, index));
                            }) })] }), _jsxs("div", { className: "mb-8", children: [_jsx("h2", { className: "text-2xl font-bold mb-4", children: "Recent Activity" }), _jsx("ul", { className: "space-y-4", children: recentActivity.map((activity, index) => {
                                const Icon = activity.icon;
                                return (_jsxs("li", { className: "flex items-center bg-white shadow p-4 rounded", children: [_jsx(Icon, { className: "w-5 h-5 text-gray-600 mr-3" }), _jsxs("div", { children: [_jsx("p", { className: "text-sm font-medium", children: activity.action }), _jsx("p", { className: "text-xs text-gray-400", children: activity.time })] })] }, index));
                            }) })] })] }) }));
};
export default Dashboard;
