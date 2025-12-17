import React from 'react';
import { BarChart3, Settings, Database, Wifi, Brain, Shield, TrendingUp } from 'lucide-react';

const Dashboard: React.FC = () => {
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-6">

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Users</h2>
          {Users.map(user => <p key={user} className="text-gray-700">{user}</p>)}
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Quick Stats</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickStats.map((stat, index) => (
              <div key={index} className="bg-white shadow rounded p-4">
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className={`text-xl font-semibold ${stat.color}`}>{stat.value}</p>
                <p className="text-xs text-gray-400">{stat.change} change</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Dashboard Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {dashboardCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <a key={index} href={card.link} className={`p-4 rounded shadow text-white ${card.color} hover:opacity-90 transition`}>
                  <div className="flex items-center mb-2">
                    <Icon className="w-6 h-6 mr-2" />
                    <h3 className="text-lg font-semibold">{card.title}</h3>
                  </div>
                  <p className="text-sm">{card.description}</p>
                  <p className="mt-2 text-xs">{card.stats}</p>
                </a>
              );
            })}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
          <ul className="space-y-4">
            {recentActivity.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <li key={index} className="flex items-center bg-white shadow p-4 rounded">
                  <Icon className="w-5 h-5 text-gray-600 mr-3" />
                  <div>
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-gray-400">{activity.time}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
