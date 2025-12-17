import React from 'react';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

interface HackathonCardProps {
    title: string;
    date: string;
    location: string;
    participants?: string;
    status: 'upcoming' | 'hosted';
    image: string;
}

const HackathonCard: React.FC<HackathonCardProps> = ({ title, date, location, participants, status, image }) => {
    return (
        <div className="group relative bg-gray-800/40 border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 flex flex-col h-full">
            {/* Image Container */}
            <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent z-10" />
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute top-4 right-4 z-20 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md border ${status === 'upcoming'
                        ? 'bg-blue-500/20 border-blue-400/30 text-blue-300'
                        : 'bg-green-500/20 border-green-400/30 text-green-300'
                    }`}>
                    {status === 'upcoming' ? 'Registration Open' : 'Completed'}
                </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {title}
                </h3>

                <div className="space-y-2 mb-6 flex-1">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                        <Calendar className="w-4 h-4 text-blue-400" />
                        <span>{date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                        <MapPin className="w-4 h-4 text-blue-400" />
                        <span>{location}</span>
                    </div>
                    {participants && (
                        <div className="flex items-center gap-2 text-gray-400 text-sm">
                            <Users className="w-4 h-4 text-blue-400" />
                            <span>{participants} Participants</span>
                        </div>
                    )}
                </div>

                <button className="w-full mt-auto py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium text-white flex items-center justify-center gap-2 transition-colors group/btn">
                    {status === 'upcoming' ? 'Register Now' : 'View Details'}
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
            </div>
        </div>
    );
};

export default HackathonCard;
