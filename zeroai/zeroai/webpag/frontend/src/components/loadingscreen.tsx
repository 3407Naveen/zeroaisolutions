import React from 'react';
import { Zap } from 'lucide-react';

const LoadingScreen: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 flex items-center justify-center">
      <div className="text-center">
        <div className="relative">
          <div className="absolute inset-0 animate-ping">
            <Zap className="w-24 h-24 mx-auto text-blue-300 opacity-75" />
          </div>
          <Zap className="w-24 h-24 mx-auto text-white animate-pulse" />
        </div>
        
        <h1 className="text-6xl font-bold text-white mt-8 tracking-tight">
          Zero
        </h1>
        
        <div className="mt-6 flex justify-center">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
            <div className="w-3 h-3 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          </div>
        </div>
        
        <p className="text-blue-200 mt-4 text-lg font-light">
          Powering the Future of AI
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;