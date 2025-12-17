import React from 'react';
import { ArrowLeft, Calendar, CheckCircle, Briefcase, Award, Terminal } from 'lucide-react';
import { YearData } from '../data/curriculumData';

interface YearDetailViewProps {
    data: YearData;
    onBack: () => void;
}

export const YearDetailView: React.FC<YearDetailViewProps> = ({ data, onBack }) => {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Hero Section */}
            <div className="relative h-[50vh] min-h-[400px]">
                <img
                    src={data.hero.image}
                    alt={data.yearTitle}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40" />
                <div className="absolute inset-0 flex flex-col justify-center px-6 max-w-7xl mx-auto">
                    <button
                        onClick={onBack}
                        className="text-white/80 hover:text-white flex items-center mb-8 w-fit transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 mr-2" /> Back to Curriculum
                    </button>
                    <span className="text-green-400 font-bold tracking-wider uppercase mb-2">
                        {data.yearTitle}
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 max-w-4xl">
                        {data.hero.headline}
                    </h1>
                    <p className="text-xl text-gray-200 max-w-2xl">
                        {data.hero.subtitle}
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 -mt-20 relative z-10">

                {/* Overview Card */}
                <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
                    <h2 className="text-2xl font-bold mb-4 text-gray-900">Year Overview</h2>
                    <p className="text-gray-700 leading-relaxed text-lg">
                        {data.overview.text}
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">

                    {/* Main Content (Left 2/3) */}
                    <div className="lg:col-span-2 space-y-12">

                        {/* Monthly Roadmap */}
                        <section>
                            <div className="flex items-center mb-6">
                                <Calendar className="w-6 h-6 text-blue-600 mr-2" />
                                <h2 className="text-2xl font-bold text-gray-900">Learning Roadmap</h2>
                            </div>
                            <div className="space-y-6">
                                {data.modules.map((module, index) => (
                                    <div key={index} className="bg-white border-l-4 border-blue-600 rounded-r-xl shadow-sm hover:shadow-md transition-shadow p-6">
                                        <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
                                            {module.monthRange}
                                        </span>
                                        <h3 className="text-xl font-bold text-gray-900 mt-1 mb-2">{module.title}</h3>
                                        <p className="text-gray-600">{module.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Hands On */}
                        <section>
                            <div className="flex items-center mb-6">
                                <Terminal className="w-6 h-6 text-purple-600 mr-2" />
                                <h2 className="text-2xl font-bold text-gray-900">Hands-on & Practical</h2>
                            </div>
                            <div className="grid sm:grid-cols-2 gap-4">
                                {data.handsOn.map((item, idx) => (
                                    <div key={idx} className="bg-purple-50 rounded-xl p-6 border border-purple-100">
                                        <h3 className="font-bold text-purple-900 mb-3">{item.title}</h3>
                                        <ul className="space-y-2">
                                            {item.items.map((i, k) => (
                                                <li key={k} className="flex items-start text-purple-800 text-sm">
                                                    <span className="mr-2">•</span> {i}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </section>

                    </div>

                    {/* Sidebar (Right 1/3) */}
                    <div className="space-y-8">

                        {/* Skills */}
                        <div className="bg-white rounded-xl shadow-md p-6">
                            <div className="flex items-center mb-4">
                                <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                                <h3 className="text-lg font-bold text-gray-900">Skills You'll Gain</h3>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {data.skills.map((skill, i) => (
                                    <span key={i} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Career */}
                        <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-xl shadow-md p-6">
                            <div className="flex items-center mb-4">
                                <Briefcase className="w-5 h-5 text-yellow-500 mr-2" />
                                <h3 className="text-lg font-bold text-white">Career Impact</h3>
                            </div>

                            <div className="mb-4">
                                <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Roles Unlocked</p>
                                <div className="space-y-1">
                                    {data.career.roles.map((role, r) => (
                                        <div key={r} className="text-white font-medium">• {role}</div>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-700">
                                <p className="text-gray-400 text-sm uppercase tracking-wider mb-1">Readiness Level</p>
                                <div className="flex items-center text-yellow-400 font-bold text-lg">
                                    <Award className="w-5 h-5 mr-2" />
                                    {data.career.readiness}
                                </div>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="bg-blue-600 rounded-xl shadow-md p-6 text-center">
                            <h3 className="text-white font-bold text-xl mb-2">Ready to Start?</h3>
                            <p className="text-blue-100 mb-6 text-sm">Begin this module today and accelerate your AI journey.</p>
                            <button className="w-full bg-white text-blue-600 font-bold py-3 rounded-lg hover:bg-gray-100 transition-colors">
                                Enroll in This Year
                            </button>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
};
