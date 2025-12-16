import React from 'react';
import { ArrowRight, Sparkles, Brain, Zap, Users, Award, Globe } from 'lucide-react';
import { PageType } from '../../App';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
  onAuthClick: (mode: 'signin' | 'signup') => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate, onAuthClick }) => {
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

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-transparent"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full opacity-10 blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500 rounded-full opacity-10 blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-6 h-6 text-blue-300" />
                <span className="text-blue-300 font-medium">Next-Generation AI Platform</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Welcome to
                <span className="block bg-gradient-to-r from-blue-300 to-white bg-clip-text text-transparent">
                  Zero AI Solution
                </span>
              </h1>

              <p className="text-xl text-blue-100 leading-relaxed">
                Empowering individuals, enterprises, and developers with accessible AI solutions,
                real-time IoT integration, and an educational ecosystem to fuel the future of intelligent technologies.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onAuthClick('signup')}
                  className="px-8 py-4 bg-white text-blue-900 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5 ml-2 inline" />
                </button>
                <button
                  onClick={() => onNavigate('about')}
                  className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all duration-200"
                >
                  Learn More
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10 bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <Globe className="w-16 h-16 text-blue-300 mb-4 mx-auto animate-spin" style={{ animationDuration: '10s' }} />
                <h3 className="text-2xl font-bold text-center mb-4">AI-Powered Future</h3>
                <p className="text-blue-100 text-center">Experience the next generation of intelligent technology</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Innovative AI Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our comprehensive suite of AI-powered tools and services designed to accelerate innovation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group p-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-700 transition-colors">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trusted by Innovation Leaders
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-blue-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Build the Future?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of innovators already using Zero AI Solution to transform their ideas into reality
          </p>
          <button
            onClick={() => onNavigate('products')}
            className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            Start Your Journey
            <ArrowRight className="w-5 h-5 ml-2 inline" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;