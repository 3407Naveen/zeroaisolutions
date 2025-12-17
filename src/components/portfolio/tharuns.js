import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Github, Linkedin, Mail, ExternalLink, Globe, Server, Smartphone, Heart, Send, } from 'lucide-react';
const App = () => {
    // Header state
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    // Contact form state
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    useEffect(() => {
        // Scroll listener for header background
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    // Scroll helper
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMenuOpen(false);
        }
    };
    // Contact form handlers
    const handleChange = (e) => {
        setFormData(Object.assign(Object.assign({}, formData), { [e.target.name]: e.target.value }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert("Thank you for your message! I'll get back to you soon.");
        setFormData({ name: '', email: '', subject: '', message: '' });
    };
    // Data
    const contactInfo = [
        {
            icon: Mail,
            title: 'Email',
            detail: 'tharunvivacious@gmail.com',
            link: 'mailto:tharunvivacious@gmail.com',
        },
        {
            icon: Globe,
            title: 'Location',
            detail: 'Chennai, Tamil Nadu',
            link: null,
        },
    ];
    const skillCategories = [
        {
            icon: Globe,
            title: 'Frontend',
            skills: [
                { name: 'HTML', level: 100 },
                { name: 'CSS', level: 100 },
            ],
        },
        {
            icon: Server,
            title: 'Backend',
            skills: [
                { name: 'JavaScript', level: 50 },
            ],
        },
        {
            icon: Server,
            title: 'Python Libraries',
            skills: [
                { name: 'Numpy', level: 80 },
                { name: 'Pandas', level: 80 },
                { name: 'Scikit-learn Framework', level: 50 },
            ],
        },
        {
            icon: Smartphone,
            title: 'Tools & Others',
            skills: [{ name: 'Git', level: 50 },
            ]
        }
    ];
    const projects = [
        {
            title: 'Portfolio',
            description: 'Personal Portfolio showcasing web development skills and projects.',
            technologies: ['HTML', 'CSS', 'JavaScript', 'TypeScript'],
            image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
            liveUrl: 'https://naveencodes.firebaseapp.com/',
            githubUrl: 'https://github.com/3407Naveen/naveen-work24-25',
        }
    ];
    // Scroll helper for Hero button
    const scrollToAbout = () => {
        scrollToSection('about');
    };
    // Scroll helper for View My Work button
    const scrollToProjects = () => {
        scrollToSection('projects');
    };
    return (_jsxs(_Fragment, { children: [_jsx("header", { className: `fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`, children: _jsxs("nav", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "flex justify-between items-center py-4", children: [_jsx("div", { className: "text-xl font-bold text-white cursor-pointer", onClick: () => scrollToSection('home'), children: "THARUN S" }), _jsx("div", { className: "hidden md:flex space-x-8", children: ['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (_jsx("button", { onClick: () => scrollToSection(item.toLowerCase()), className: "text-slate-600 hover:text-orange-500 transition-colors duration-200 font-medium", children: item }, item))) }), _jsx("button", { className: "md:hidden text-slate-600", onClick: () => setIsMenuOpen(!isMenuOpen), "aria-label": "Toggle menu", children: isMenuOpen ? _jsx(X, { size: 24 }) : _jsx(Menu, { size: 24 }) })] }), isMenuOpen && (_jsx("div", { className: "md:hidden bg-white border-t border-slate-200", children: _jsx("div", { className: "py-4 space-y-2", children: ['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (_jsx("button", { onClick: () => scrollToSection(item.toLowerCase()), className: "block w-full text-left px-4 py-2 text-slate-600 hover:text-orange-500 hover:bg-orange-50 transition-colors duration-200", children: item }, item))) }) }))] }) }), _jsxs("section", { id: "home", className: "min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden pt-20", children: [_jsx("div", { className: "absolute inset-0 opacity-10", children: _jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_200px,#3b82f6,transparent)]" }) }), _jsx("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10", children: _jsxs("div", { className: "space-y-8", children: [_jsxs("div", { className: "space-y-4", children: [_jsxs("h1", { className: "text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight", children: ["Hi, I'm", ' ', _jsx("span", { className: "bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent", children: "THARUN S" })] }), _jsx("p", { className: "text-xl sm:text-2xl text-slate-300 font-light", children: "DATA ANALYST" })] }), _jsx("p", { className: "text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed", children: "I explore and analyze data to uncover insights that drive informed business decisions. With a focus on clarity and accuracy, I clean, transform, and visualize data to tell compelling, actionable stories. Driven by curiosity and impact, I turn complex datasets into meaningful patterns and strategic opportunities. I blend analytical thinking with tools like Excel, SQL, and Python to deliver data-driven, user-focused solutions.            " }), _jsxs("div", { className: "flex justify-center space-x-6", children: [_jsx("a", { href: "https://github.com/tharunvivacious-maker", className: "p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm", "aria-label": "GitHub", target: "_blank", rel: "noreferrer", children: _jsx(Github, { size: 24 }) }), _jsx("a", { href: "https://www.linkedin.com/in/tharun-s-291b6b364?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", className: "p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm", "aria-label": "LinkedIn", target: "_blank", rel: "noreferrer", children: _jsx(Linkedin, { size: 24 }) }), _jsx("button", { onClick: () => {
                                                const gmailComposeUrl = 'https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=tharunvivacious@gmail.com';
                                                window.open(gmailComposeUrl, '_blank');
                                            }, className: "p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm cursor-pointer", "aria-label": "Gmail Compose", type: "button", children: _jsx(Mail, { size: 24 }) })] }), _jsx("div", { className: "flex flex-col sm:flex-row gap-4 justify-center items-center pt-8", children: _jsx("button", { onClick: scrollToProjects, className: "bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 shadow-lg hover:shadow-xl", children: "View My Work" }) })] }) }), _jsx("button", { onClick: scrollToAbout, className: "absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 hover:text-white transition-colors duration-200 animate-bounce", "aria-label": "Scroll down", children: _jsx(ChevronDown, { size: 32 }) })] }), _jsxs("section", { id: "about", className: "py-20 bg-white max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("h2", { className: "text-3xl sm:text-4xl font-bold text-slate-800 mb-8 text-center", children: "About Me" }), _jsx("p", { className: "text-slate-700 max-w-3xl mx-auto leading-relaxed text-lg text-center", children: "I\u2019m Tharun,An enthusiastic Data Analyst passionate about transforming data into meaningful insights and strategic value. With a strong foundation in data cleaning, statistical analysis, and visualization, I uncover patterns that drive informed decision-making. Skilled in tools like Python, SQL, Excel, and Tableau, I turn raw data into clear, actionable narratives that support business goals. I strive to deliver data solutions that not only reveal hidden opportunities but also empower teams with clarity, accuracy, and impact." })] }), _jsx("section", { id: "skills", className: "py-20 bg-slate-50", children: _jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-3xl sm:text-4xl font-bold text-slate-800 mb-4", children: "Skills & Expertise" }), _jsx("div", { className: "w-20 h-1 bg-orange-500 mx-auto" })] }), _jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-8", children: skillCategories.map((category, categoryIndex) => (_jsxs("div", { className: "bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300", children: [_jsxs("div", { className: "flex items-center mb-6", children: [_jsx("div", { className: "p-3 bg-orange-100 rounded-lg mr-4", children: _jsx(category.icon, { size: 24, className: "text-orange-600" }) }), _jsx("h3", { className: "text-xl font-semibold text-slate-800", children: category.title })] }), _jsx("div", { className: "space-y-4", children: category.skills.map((skill, skillIndex) => (_jsxs("div", { children: [_jsxs("div", { className: "flex justify-between items-center mb-2", children: [_jsx("span", { className: "text-slate-700 font-medium", children: skill.name }), _jsxs("span", { className: "text-slate-500 text-sm", children: [skill.level, "%"] })] }), _jsx("div", { className: "w-full bg-slate-200 rounded-full h-2", children: _jsx("div", { className: "bg-gradient-to-r from-orange-400 to-orange-600 h-2 rounded-full transition-all duration-1000 ease-out", style: { width: `${skill.level}%` } }) })] }, skillIndex))) })] }, categoryIndex))) })] }) }), _jsx("section", { id: "projects", className: "py-20 bg-white", children: _jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-3xl sm:text-4xl font-bold text-slate-800 mb-4", children: "Projects" }), _jsx("div", { className: "w-20 h-1 bg-orange-500 mx-auto" })] }), _jsx("div", { className: "grid md:grid-cols-2 gap-10", children: projects.map((project, index) => (_jsxs("div", { className: "bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300", children: [_jsx("img", { src: project.image, alt: project.title, className: "w-full h-48 object-cover" }), _jsxs("div", { className: "p-6", children: [_jsx("h3", { className: "text-xl font-semibold mb-2 text-slate-800", children: project.title }), _jsx("p", { className: "text-slate-600 mb-4", children: project.description }), _jsx("div", { className: "mb-4 flex flex-wrap gap-2", children: project.technologies.map((tech, i) => (_jsx("span", { className: "bg-orange-100 text-orange-600 text-sm font-semibold px-3 py-1 rounded-full", children: tech }, i))) }), _jsxs("div", { className: "flex space-x-4", children: [_jsxs("a", { href: project.liveUrl, target: "_blank", rel: "noreferrer", className: "text-orange-600 hover:text-orange-800 flex items-center gap-1 font-medium", children: ["Live Demo ", _jsx(ExternalLink, { size: 16 })] }), _jsxs("a", { href: project.githubUrl, target: "_blank", rel: "noreferrer", className: "text-orange-600 hover:text-orange-800 flex items-center gap-1 font-medium", children: ["GitHub ", _jsx(Github, { size: 16 })] })] })] })] }, index))) })] }) }), _jsx("section", { id: "contact", className: "py-20 bg-slate-50", children: _jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "text-center mb-16", children: [_jsx("h2", { className: "text-3xl sm:text-4xl font-bold text-slate-800 mb-4", children: "Contact Me" }), _jsx("div", { className: "w-20 h-1 bg-orange-500 mx-auto" })] }), _jsxs("div", { className: "grid md:grid-cols-2 gap-12", children: [_jsx("div", { className: "space-y-8", children: contactInfo.map((contact, idx) => (_jsxs("div", { className: "flex items-center space-x-4", children: [_jsx("div", { className: "p-3 bg-orange-100 rounded-lg text-orange-600", children: _jsx(contact.icon, { size: 24 }) }), _jsxs("div", { children: [_jsx("h3", { className: "font-semibold text-slate-800", children: contact.title }), contact.link ? (_jsx("a", { href: contact.link, className: "text-slate-600 hover:text-orange-600 transition-colors", children: contact.detail })) : (_jsx("p", { className: "text-slate-600", children: contact.detail }))] })] }, idx))) }), _jsxs("form", { onSubmit: handleSubmit, className: "bg-white p-8 rounded-lg shadow-lg", children: [_jsxs("div", { className: "mb-4", children: [_jsx("label", { htmlFor: "name", className: "block text-slate-700 font-semibold mb-1", children: "Name" }), _jsx("input", { type: "text", id: "name", name: "name", value: formData.name, onChange: handleChange, required: true, className: "w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { htmlFor: "email", className: "block text-slate-700 font-semibold mb-1", children: "Email" }), _jsx("input", { type: "email", id: "email", name: "email", value: formData.email, onChange: handleChange, required: true, className: "w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { htmlFor: "subject", className: "block text-slate-700 font-semibold mb-1", children: "Subject" }), _jsx("input", { type: "text", id: "subject", name: "subject", value: formData.subject, onChange: handleChange, required: true, className: "w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500" })] }), _jsxs("div", { className: "mb-6", children: [_jsx("label", { htmlFor: "message", className: "block text-slate-700 font-semibold mb-1", children: "Message" }), _jsx("textarea", { id: "message", name: "message", rows: 5, value: formData.message, onChange: handleChange, required: true, className: "w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none" })] }), _jsxs("button", { type: "submit", className: "bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center gap-2", children: ["Send Message ", _jsx(Send, { size: 20 })] })] })] })] }) }), _jsx("footer", { className: "bg-white py-6 mt-20 shadow-inner", children: _jsxs("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center text-slate-600 text-sm", children: [_jsxs("p", { children: ["\u00A9 ", new Date().getFullYear(), " Tharun S. Made with", ' ', _jsx(Heart, { className: "inline-block text-orange-500", size: 14 }), " and React."] }), _jsxs("div", { className: "flex space-x-6 mt-3 sm:mt-0", children: [_jsx("a", { href: "https://github.com/tharunvivacious-maker", target: "_blank", rel: "noreferrer", className: "hover:text-orange-600 transition-colors", "aria-label": "GitHub", children: _jsx(Github, { size: 20 }) }), _jsx("a", { href: "https://www.linkedin.com/in/tharun-s-291b6b364?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", target: "_blank", rel: "noreferrer", className: "hover:text-orange-600 transition-colors", "aria-label": "LinkedIn", children: _jsx(Linkedin, { size: 20 }) })] })] }) })] }));
};
export default App;
