import React, { useState } from 'react';
import { BookOpen, Video, Users, Award, ArrowRight } from 'lucide-react';
import { curriculumData } from '../../data/curriculumData';
import { YearDetailView } from '../YearDetailView';

const EducationPage: React.FC = () => {
  const [selectedYearId, setSelectedYearId] = useState<number | null>(null);

  // If a year is selected, show the detail view
  if (selectedYearId !== null) {
    const selectedData = curriculumData.find(c => c.id === selectedYearId);
    if (selectedData) {
      return (
        <YearDetailView
          data={selectedData}
          onBack={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setSelectedYearId(null);
          }}
        />
      );
    }
  }

  // Summary View
  const features = [
    {
      icon: Video,
      title: 'Interactive Video Lessons',
      description: 'High-quality video content with hands-on coding exercises'
    },
    {
      icon: Users,
      title: 'Expert Instructors',
      description: 'Learn from industry professionals and AI researchers'
    },
    {
      icon: Award,
      title: 'Certificates',
      description: 'Earn recognized certificates upon course completion'
    },
    {
      icon: BookOpen,
      title: 'Comprehensive Materials',
      description: 'Access to documentation, code samples, and resources'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-600 to-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-6">AI Education Hub</h1>
          <p className="text-xl text-green-100 max-w-3xl mx-auto">
            Master artificial intelligence through our comprehensive educational ecosystem.
            From Year 1 to Year 4, we have the perfect learning path for you.
          </p>
        </div>
      </section>


      {/* Courses Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Year-wise Curriculum</h2>
            <p className="text-xl text-gray-600">Your AI journey from Year 1 to Year 4</p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {curriculumData.map((year) => (
              <div
                key={year.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full cursor-pointer group"
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setSelectedYearId(year.id);
                }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={year.hero.image}
                    alt={year.yearTitle}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{year.yearTitle}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">{year.overview.text}</p>

                  <div className="flex items-center text-blue-600 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                    View Roadmap <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features (Why Choose Our Platform?) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Our Platform?</h2>
            <p className="text-xl text-gray-600">Experience the future of AI education with our innovative approach</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default EducationPage;
