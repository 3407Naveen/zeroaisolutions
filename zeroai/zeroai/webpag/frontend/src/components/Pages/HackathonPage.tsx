import React, { useState } from 'react';
import HackathonCard from '../HackathonCard';

function HackathonPage() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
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
      status: "upcoming" as const,
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
    },

  ];



  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-x-hidden">

      {/* Header */}
      <header className="p-6 border-b border-white/5 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-white bg-clip-text text-transparent">
            ZeroAI Hackathons
          </span>
          {/* Notify Me in Header now */}
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-medium transition-colors">
            Join Community
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-20">

        {/* Upcoming Section */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              🚀 Upcoming Hackathons
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingHackathons.map((hackathon, index) => (
              <HackathonCard key={index} {...hackathon} />
            ))}
          </div>
        </section>



        {/* Newsletter Section */}
        <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-white/10 p-8 md:p-12 text-center">
          <div className="bg-blue-500/20 blur-[100px] absolute -top-20 -left-20 w-64 h-64 rounded-full"></div>
          <div className="bg-purple-500/20 blur-[100px] absolute -bottom-20 -right-20 w-64 h-64 rounded-full"></div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Never Miss a Hackathon</h2>
            <p className="text-gray-300 mb-8">
              Join our community and get notified about upcoming events, winners, and tech talks.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="px-6 py-3 bg-gray-950/50 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto min-w-[300px]"
                required
              />
              <button
                type="submit"
                className="px-8 py-3 bg-white text-gray-900 font-bold rounded-xl hover:bg-gray-100 transition-colors"
              >
                Notify Me
              </button>
            </form>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 mt-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <div>
            © 2025 Zero AI Solutions. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default HackathonPage;
