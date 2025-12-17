import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { BookOpen, Video, Users, Award, ArrowRight } from 'lucide-react';
import { curriculumData } from '../../data/curriculumData';
import { YearDetailView } from '../YearDetailView';
const EducationPage = () => {
    const [selectedYearId, setSelectedYearId] = useState(null);
    // If a year is selected, show the detail view
    if (selectedYearId !== null) {
        const selectedData = curriculumData.find(c => c.id === selectedYearId);
        if (selectedData) {
            return (_jsx(YearDetailView, { data: selectedData, onBack: () => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    setSelectedYearId(null);
                } }));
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
    return (_jsxs("div", { className: "min-h-screen bg-gray-50", children: [_jsx("section", { className: "bg-gradient-to-br from-green-600 to-blue-600 text-white py-20", children: _jsxs("div", { className: "max-w-7xl mx-auto px-6 text-center", children: [_jsx("h1", { className: "text-5xl font-bold mb-6", children: "AI Education Hub" }), _jsx("p", { className: "text-xl text-green-100 max-w-3xl mx-auto", children: "Master artificial intelligence through our comprehensive educational ecosystem. From Year 1 to Year 4, we have the perfect learning path for you." })] }) }), _jsx("section", { className: "py-20", children: _jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl font-bold text-gray-900 mb-4", children: "Year-wise Curriculum" }), _jsx("p", { className: "text-xl text-gray-600", children: "Your AI journey from Year 1 to Year 4" })] }), _jsx("div", { className: "grid lg:grid-cols-4 gap-8", children: curriculumData.map((year) => (_jsxs("div", { className: "bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full cursor-pointer group", onClick: () => {
                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                    setSelectedYearId(year.id);
                                }, children: [_jsxs("div", { className: "relative h-48 overflow-hidden", children: [_jsx("img", { src: year.hero.image, alt: year.yearTitle, className: "w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" }), _jsx("div", { className: "absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" })] }), _jsxs("div", { className: "p-6 flex-1 flex flex-col", children: [_jsx("h3", { className: "text-xl font-bold text-gray-900 mb-2", children: year.yearTitle }), _jsx("p", { className: "text-gray-600 text-sm mb-4 line-clamp-3 flex-1", children: year.overview.text }), _jsxs("div", { className: "flex items-center text-blue-600 font-semibold text-sm group-hover:translate-x-1 transition-transform", children: ["View Roadmap ", _jsx(ArrowRight, { className: "w-4 h-4 ml-1" })] })] })] }, year.id))) })] }) }), _jsx("section", { className: "py-20 bg-white", children: _jsxs("div", { className: "max-w-7xl mx-auto px-6", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-4xl font-bold text-gray-900 mb-4", children: "Why Choose Our Platform?" }), _jsx("p", { className: "text-xl text-gray-600", children: "Experience the future of AI education with our innovative approach" })] }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-8", children: features.map((feature, index) => {
                                const Icon = feature.icon;
                                return (_jsxs("div", { className: "text-center p-6 rounded-xl hover:bg-gray-50 transition-colors", children: [_jsx("div", { className: "w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4", children: _jsx(Icon, { className: "w-8 h-8 text-green-600" }) }), _jsx("h3", { className: "text-xl font-bold text-gray-900 mb-2", children: feature.title }), _jsx("p", { className: "text-gray-600", children: feature.description })] }, index));
                            }) })] }) })] }));
};
export default EducationPage;
