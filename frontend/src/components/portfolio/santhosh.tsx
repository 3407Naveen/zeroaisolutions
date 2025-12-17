import React, { useState, useEffect } from 'react';
import {
    Menu,
    X,
    ChevronDown,
    Github,
    Linkedin,
    Mail,
    ExternalLink,
    Globe,
    Server,
    Smartphone,
    Heart,
    Send,
} from 'lucide-react';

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
    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMenuOpen(false);
        }
    };

    // Contact form handlers
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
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
            detail: 'santhosh@example.com',
            link: 'mailto:santhosh@example.com',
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
                { name: 'React', level: 85 },
                { name: 'JavaScript', level: 80 },
            ],
        },
        {
            icon: Server,
            title: 'Backend',
            skills: [
                { name: 'Node.js', level: 75 },
            ],
        },
        {
            icon: Smartphone,
            title: 'Tools & Others',
            skills: [{ name: 'Git', level: 70 }]
        }
    ];

    const projects = [
        {
            title: 'Web Application',
            description:
                'A modern web application built with React and Node.js, featuring responsive design and user-friendly interface.',
            technologies: ['React', 'TypeScript', 'Node.js'],
            image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop',
            liveUrl: '',
            githubUrl: '',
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

    return (
        <>
            {/* Header */}
            <header
                className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
                    }`}
            >
                <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-4">
                        <div className="text-xl font-bold text-white cursor-pointer" onClick={() => scrollToSection('home')}>
                            SANTHOSH S
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex space-x-8">
                            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(item.toLowerCase())}
                                    className="text-slate-600 hover:text-orange-500 transition-colors duration-200 font-medium"
                                >
                                    {item}
                                </button>
                            ))}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden text-slate-600"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    {isMenuOpen && (
                        <div className="md:hidden bg-white border-t border-slate-200">
                            <div className="py-4 space-y-2">
                                {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
                                    <button
                                        key={item}
                                        onClick={() => scrollToSection(item.toLowerCase())}
                                        className="block w-full text-left px-4 py-2 text-slate-600 hover:text-orange-500 hover:bg-orange-50 transition-colors duration-200"
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </nav>
            </header>

            {/* Hero */}
            <section
                id="home"
                className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden pt-20"
            >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_200px,#3b82f6,transparent)]"></div>
                </div>

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                                Hi, I'm{' '}
                                <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                                    SANTHOSH S
                                </span>
                            </h1>
                            <p className="text-xl sm:text-2xl text-slate-300 font-light">
                                Full Stack Developer
                            </p>
                        </div>

                        <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                            I build modern web applications with clean code and intuitive user experiences.
                            Passionate about creating scalable solutions that make a difference.
                            Skilled in both frontend and backend technologies to deliver complete digital solutions.
                        </p>

                        <div className="flex justify-center space-x-6">
                            <a
                                href="https://github.com"
                                className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm"
                                aria-label="GitHub"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <Github size={24} />
                            </a>
                            <a
                                href="https://linkedin.com"
                                className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm"
                                aria-label="LinkedIn"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <Linkedin size={24} />
                            </a>
                            <button
                                onClick={() => {
                                    const gmailComposeUrl =
                                        'https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=santhosh@example.com';
                                    window.open(gmailComposeUrl, '_blank');
                                }}
                                className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm cursor-pointer"
                                aria-label="Gmail Compose"
                                type="button"
                            >
                                <Mail size={24} />
                            </button>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
                            <button
                                onClick={scrollToProjects}
                                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 shadow-lg hover:shadow-xl"
                            >
                                View My Work
                            </button>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <button
                    onClick={scrollToAbout}
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 hover:text-white transition-colors duration-200 animate-bounce"
                    aria-label="Scroll down"
                >
                    <ChevronDown size={32} />
                </button>
            </section>

            {/* About */}
            <section
                id="about"
                className="py-20 bg-white max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
            >
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-8 text-center">
                    About Me
                </h2>
                <p className="text-slate-700 max-w-3xl mx-auto leading-relaxed text-lg text-center">
                    I'm Santhosh, a dedicated Full Stack Developer passionate about building innovative web solutions.
                    With expertise in modern web technologies, I create responsive and efficient applications.
                    I focus on writing clean, maintainable code and delivering exceptional user experiences.
                </p>
            </section>

            {/* Skills */}
            <section id="skills" className="py-20 bg-slate-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
                            Skills & Expertise
                        </h2>
                        <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {skillCategories.map((category, categoryIndex) => (
                            <div
                                key={categoryIndex}
                                className="bg-white rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
                            >
                                <div className="flex items-center mb-6">
                                    <div className="p-3 bg-orange-100 rounded-lg mr-4">
                                        <category.icon size={24} className="text-orange-600" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-slate-800">
                                        {category.title}
                                    </h3>
                                </div>

                                <div className="space-y-4">
                                    {category.skills.map((skill, skillIndex) => (
                                        <div key={skillIndex}>
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-slate-700 font-medium">{skill.name}</span>
                                                <span className="text-slate-500 text-sm">{skill.level}%</span>
                                            </div>
                                            <div className="w-full bg-slate-200 rounded-full h-2">
                                                <div
                                                    className="bg-gradient-to-r from-orange-400 to-orange-600 h-2 rounded-full transition-all duration-1000 ease-out"
                                                    style={{ width: `${skill.level}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects */}
            <section id="projects" className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
                            Projects
                        </h2>
                        <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-10">
                        {projects.map((project, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
                            >
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold mb-2 text-slate-800">
                                        {project.title}
                                    </h3>
                                    <p className="text-slate-600 mb-4">{project.description}</p>
                                    <div className="mb-4 flex flex-wrap gap-2">
                                        {project.technologies.map((tech, i) => (
                                            <span
                                                key={i}
                                                className="bg-orange-100 text-orange-600 text-sm font-semibold px-3 py-1 rounded-full"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="flex space-x-4">
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-orange-600 hover:text-orange-800 flex items-center gap-1 font-medium"
                                        >
                                            Live Demo <ExternalLink size={16} />
                                        </a>
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-orange-600 hover:text-orange-800 flex items-center gap-1 font-medium"
                                        >
                                            GitHub <Github size={16} />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section id="contact" className="py-20 bg-slate-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
                            Contact Me
                        </h2>
                        <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div className="space-y-8">
                            {contactInfo.map((contact, idx) => (
                                <div key={idx} className="flex items-center space-x-4">
                                    <div className="p-3 bg-orange-100 rounded-lg text-orange-600">
                                        <contact.icon size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-slate-800">{contact.title}</h3>
                                        {contact.link ? (
                                            <a
                                                href={contact.link}
                                                className="text-slate-600 hover:text-orange-600 transition-colors"
                                            >
                                                {contact.detail}
                                            </a>
                                        ) : (
                                            <p className="text-slate-600">{contact.detail}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Contact Form */}
                        <form
                            onSubmit={handleSubmit}
                            className="bg-white p-8 rounded-lg shadow-lg"
                        >
                            <div className="mb-4">
                                <label
                                    htmlFor="name"
                                    className="block text-slate-700 font-semibold mb-1"
                                >
                                    Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                />
                            </div>

                            <div className="mb-4">
                                <label
                                    htmlFor="email"
                                    className="block text-slate-700 font-semibold mb-1"
                                >
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                />
                            </div>

                            <div className="mb-4">
                                <label
                                    htmlFor="subject"
                                    className="block text-slate-700 font-semibold mb-1"
                                >
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                />
                            </div>

                            <div className="mb-6">
                                <label
                                    htmlFor="message"
                                    className="block text-slate-700 font-semibold mb-1"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center gap-2"
                            >
                                Send Message <Send size={20} />
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white py-6 mt-20 shadow-inner">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center text-slate-600 text-sm">
                    <p>
                        &copy; {new Date().getFullYear()} Santhosh S. Made with{' '}
                        <Heart className="inline-block text-orange-500" size={14} /> and React.
                    </p>
                    <div className="flex space-x-6 mt-3 sm:mt-0">
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-orange-600 transition-colors"
                            aria-label="GitHub"
                        >
                            <Github size={20} />
                        </a>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-orange-600 transition-colors"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={20} />
                        </a>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default App;

