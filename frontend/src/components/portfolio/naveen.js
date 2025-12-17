import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Menu, X, ChevronDown, Github, Linkedin, Mail, ExternalLink, Globe, Server, Smartphone, Heart, Send, } from "lucide-react";
const App = () => {
    // Header state
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    // Contact form ref for emailjs
    const form = useRef(null);
    // Scroll listener for header background
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    // Scroll helper
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
            setIsMenuOpen(false);
        }
    };
    // Contact form submit using emailjs
    const sendEmail = (e) => {
        e.preventDefault();
        if (!form.current) {
            // Safety check: form ref might be null
            alert("Form is not ready");
            return;
        }
        // NOTE: Replace service ID, template ID and user/public key with your EmailJS values.
        emailjs
            .sendForm("service_cgxcbm9", // <-- your service id
        "template_ygek0mz", // <-- your template id
        form.current, "B23BlF0OHyYE8e7Xd" // <-- your public key / user id
        )
            .then(() => {
            alert("Message sent successfully!");
            // Reset the form fields
            form.current && form.current.reset();
        }, (error) => {
            alert("Failed to send the message. Please try again later.");
            console.error("EmailJS error:", error);
        });
    };
    // Data
    const contactInfo = [
        {
            icon: Mail,
            title: "Email",
            detail: "naveens2007@outlook.com",
            link: "mailto:naveens2007@outlook.com",
        },
        {
            icon: Globe,
            title: "Location",
            detail: "Chennai, Tamil Nadu",
            link: null,
        },
    ];
    const skillCategories = [
        {
            icon: Globe,
            title: "Frontend",
            skills: [
                { name: "React", level: 50 },
                { name: "TypeScript", level: 50 },
                { name: "Tailwind CSS", level: 50 },
            ],
        },
        {
            icon: Server,
            title: "Backend",
            skills: [
                { name: "Node.js", level: 50 },
                { name: "Superbase", level: 100 },
            ],
        },
        {
            icon: Smartphone,
            title: "Tools & Others",
            skills: [
                { name: "Git", level: 95 },
                { name: "Figma", level: 95 },
            ],
        },
    ];
    const projects = [
        {
            title: "Farmbazzar-AI",
            description: "FarmBazzarAI is a smart digital platform for farmers that integrates AI-powered crop price prediction, digital marketplace, insurance claim management, and loan assistance. The platform is designed with a tri-color theme inspired by the Indian national flag, symbolizing growth, unity, and empowerment for Indian farmers.",
            technologies: ["React", "TypeScript"],
            image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop",
            liveUrl: "https://farmbazzarai.web.app/",
            githubUrl: "https://github.com/3407Naveen/FarmBazzarAI",
        },
        {
            title: "Bharath-Bazaar",
            description: "Bharat Bazar is an AI-powered, voice-first, mobile-friendly, and offline-ready web application that enables rural and digitally disadvantaged vendors to create and share digital product listings using just their voice in regional languages like Hindi, Tamil, and English.🌟",
            technologies: ["HTML", "CSS", "JavaScript", "TypeScript"],
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
            liveUrl: "https://bharat-bazzar.vercel.app/",
            githubUrl: "https://github.com/3407Naveen/BharatBazzar",
        }
    ];
    // Scroll helpers
    const scrollToAbout = () => scrollToSection("about");
    const scrollToProjects = () => scrollToSection("projects");
    return (_jsxs(_Fragment, { children: [_jsx("header", { className: `fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-sm shadow-lg" : "bg-transparent"}`, children: _jsxs("nav", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("div", { className: "flex justify-between items-center py-4", children: [_jsx("div", { className: "text-xl font-bold text-white cursor-pointer", onClick: () => scrollToSection("home"), children: "NAVEEN S" }), _jsx("div", { className: "hidden md:flex space-x-8", children: ["Home", "About", "Skills", "Projects", "Contact"].map((item) => (_jsx("button", { onClick: () => scrollToSection(item.toLowerCase()), className: "text-slate-600 hover:text-orange-500 transition-colors duration-200 font-medium", children: item }, item))) }), _jsx("button", { className: "md:hidden text-slate-600", onClick: () => setIsMenuOpen(!isMenuOpen), "aria-label": "Toggle menu", children: isMenuOpen ? _jsx(X, { size: 24 }) : _jsx(Menu, { size: 24 }) })] }), isMenuOpen && (_jsx("div", { className: "md:hidden bg-white border-t border-slate-200", children: _jsx("div", { className: "py-4 space-y-2", children: ["Home", "About", "Skills", "Projects", "Contact"].map((item) => (_jsx("button", { onClick: () => scrollToSection(item.toLowerCase()), className: "block w-full text-left px-4 py-2 text-slate-600 hover:text-orange-500 hover:bg-orange-50 transition-colors duration-200", children: item }, item))) }) }))] }) }), _jsxs("section", { id: "home", className: "min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden pt-20", children: [_jsx("div", { className: "absolute inset-0 opacity-10", children: _jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_200px,#3b82f6,transparent)]" }) }), _jsx("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10", children: _jsxs("div", { className: "space-y-8", children: [_jsxs("div", { className: "space-y-4", children: [_jsxs("h1", { className: "text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight", children: ["Hi, I'm", " ", _jsx("span", { className: "bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent", children: "NAVEEN S" })] }), _jsx("p", { className: "text-xl sm:text-2xl text-slate-300 font-light", children: "MERN-Developer" })] }), _jsx("p", { className: "text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed", children: "I build robust, scalable server-side systems that power seamless digital experiences. With a focus on clean architecture and performance, I develop secure, maintainable APIs and backend logic. Driven by reliability and efficiency, I turn complex business needs into well-structured backend solutions. I blend problem-solving with clean code to deliver fast, dependable, and user-centric applications." }), _jsxs("div", { className: "flex justify-center space-x-6", children: [_jsx("a", { href: "https://github.com/3407Naveen", className: "p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm", "aria-label": "GitHub", target: "_blank", rel: "noreferrer", children: _jsx(Github, { size: 24 }) }), _jsx("a", { href: "https://www.linkedin.com/in/naveen-s-003633314?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", className: "p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm", "aria-label": "LinkedIn", target: "_blank", rel: "noreferrer", children: _jsx(Linkedin, { size: 24 }) }), _jsx("button", { onClick: () => {
                                                const gmailComposeUrl = "https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=naveens2007@outlook.com";
                                                window.open(gmailComposeUrl, "_blank");
                                            }, className: "p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm cursor-pointer", "aria-label": "Gmail Compose", type: "button", children: _jsx(Mail, { size: 24 }) })] }), _jsx("div", { className: "flex flex-col sm:flex-row gap-4 justify-center items-center pt-8", children: _jsx("button", { onClick: scrollToProjects, className: "bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 shadow-lg hover:shadow-xl", children: "View My Work" }) })] }) }), _jsx("button", { onClick: scrollToAbout, className: "absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 hover:text-white transition-colors duration-200 animate-bounce", "aria-label": "Scroll down", children: _jsx(ChevronDown, { size: 32 }) })] }), _jsxs("section", { id: "about", className: "py-20 bg-white max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("h2", { className: "text-3xl font-bold text-slate-800 mb-12 text-center", children: "About Me" }), _jsx("div", { className: "flex flex-col md:flex-row md:space-x-12 items-center md:items-start", children: _jsxs("div", { className: "max-w-3xl", children: [_jsx("p", { className: "mb-6 text-lg text-slate-700", children: "I am a passionate MERN developer dedicated to building modern and scalable web applications. With expertise in React, Node.js, and other cutting-edge technologies, I create efficient and user-friendly digital experiences." }), _jsx("p", { className: "mb-6 text-lg text-slate-700", children: "Outside of coding, I enjoy exploring new tools, contributing to open source, and continuously learning to stay on the forefront of web development." }), _jsx("p", { className: "text-lg text-slate-700", children: "Let\u2019s connect and build something amazing together!" })] }) })] }), _jsxs("section", { id: "skills", className: "py-20 bg-slate-50 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("h2", { className: "text-3xl font-bold text-slate-800 mb-12 text-center", children: "Skills" }), _jsx("div", { className: "grid md:grid-cols-3 gap-8", children: skillCategories.map(({ icon: Icon, title, skills }) => (_jsxs("div", { className: "bg-white p-6 rounded-lg shadow-lg flex flex-col", children: [_jsxs("div", { className: "flex items-center space-x-3 mb-6", children: [_jsx(Icon, { size: 30, className: "text-orange-500" }), _jsx("h3", { className: "text-xl font-semibold text-slate-800", children: title })] }), _jsx("div", { className: "space-y-4 flex-grow", children: skills.map(({ name, level }) => (_jsxs("div", { children: [_jsxs("div", { className: "flex justify-between text-slate-700 mb-1", children: [_jsx("span", { children: name }), _jsxs("span", { children: [level, "%"] })] }), _jsx("div", { className: "w-full bg-slate-200 rounded-full h-2", children: _jsx("div", { className: "bg-orange-500 h-2 rounded-full", style: { width: `${level}%` } }) })] }, name))) })] }, title))) })] }), _jsxs("section", { id: "projects", className: "py-20 bg-white max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("h2", { className: "text-3xl font-bold text-slate-800 mb-12 text-center", children: "Projects" }), _jsx("div", { className: "grid md:grid-cols-3 gap-10", children: projects.map(({ title, description, technologies, image, liveUrl, githubUrl }) => (_jsxs("div", { className: "bg-slate-50 rounded-lg shadow-lg overflow-hidden flex flex-col", children: [_jsx("img", { src: image, alt: title, className: "h-48 w-full object-cover", loading: "lazy" }), _jsxs("div", { className: "p-6 flex flex-col flex-grow", children: [_jsx("h3", { className: "text-xl font-semibold text-slate-800 mb-3", children: title }), _jsx("p", { className: "text-slate-700 flex-grow", children: description }), _jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: technologies.map((tech) => (_jsx("span", { className: "inline-block bg-orange-100 text-orange-700 text-xs font-semibold px-2 py-1 rounded", children: tech }, tech))) }), _jsxs("div", { className: "mt-6 flex gap-4", children: [liveUrl && (_jsxs("a", { href: liveUrl, target: "_blank", rel: "noreferrer", className: "flex items-center gap-1 text-orange-500 hover:text-orange-600 font-semibold", children: ["Live ", _jsx(ExternalLink, { size: 16 })] })), githubUrl && (_jsxs("a", { href: githubUrl, target: "_blank", rel: "noreferrer", className: "flex items-center gap-1 text-slate-700 hover:text-slate-900 font-semibold", children: ["Code ", _jsx(Github, { size: 16 })] }))] })] })] }, title))) })] }), _jsxs("section", { id: "contact", className: "py-20 bg-slate-50 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("h2", { className: "text-3xl font-bold text-slate-800 mb-12 text-center", children: "Contact Me" }), _jsxs("div", { className: "grid md:grid-cols-2 gap-12", children: [_jsx("div", { className: "space-y-6 flex flex-col justify-center", children: contactInfo.map(({ icon: Icon, title, detail, link }) => (_jsxs("div", { className: "flex items-center space-x-4", children: [_jsx("div", { className: "bg-orange-100 p-3 rounded-full", children: _jsx(Icon, { className: "text-orange-500", size: 24 }) }), link ? (_jsx("a", { href: link, className: "text-slate-700 font-medium hover:text-orange-500 transition-colors duration-200", children: detail })) : (_jsx("span", { className: "text-slate-700 font-medium", children: detail }))] }, title))) }), _jsxs("form", { ref: form, onSubmit: sendEmail, className: "bg-white p-8 rounded-lg shadow-lg", children: [_jsxs("div", { className: "mb-4", children: [_jsx("label", { htmlFor: "from_name", className: "block text-slate-700 font-semibold mb-1", children: "Name" }), _jsx("input", { type: "text", id: "from_name", name: "from_name", required: true, className: "w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { htmlFor: "from_email", className: "block text-slate-700 font-semibold mb-1", children: "Email" }), _jsx("input", { type: "email", id: "from_email", name: "from_email", required: true, className: "w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500" })] }), _jsxs("div", { className: "mb-4", children: [_jsx("label", { htmlFor: "subject", className: "block text-slate-700 font-semibold mb-1", children: "Subject" }), _jsx("input", { type: "text", id: "subject", name: "subject", required: true, className: "w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500" })] }), _jsxs("div", { className: "mb-6", children: [_jsx("label", { htmlFor: "message", className: "block text-slate-700 font-semibold mb-1", children: "Message" }), _jsx("textarea", { id: "message", name: "message", rows: 5, required: true, className: "w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none" })] }), _jsxs("button", { type: "submit", className: "bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center gap-2", children: ["Send Message ", _jsx(Send, { size: 20 })] })] })] })] }), _jsxs("footer", { className: "py-8 bg-white text-center text-slate-600 font-semibold", children: ["Made with ", _jsx(Heart, { className: "inline text-orange-500", size: 18 }), " by Naveen S"] })] }));
};
export default App;
