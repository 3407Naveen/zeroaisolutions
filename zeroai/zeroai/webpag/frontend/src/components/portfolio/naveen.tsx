import React, { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";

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
} from "lucide-react";

const App: React.FC = () => {
  // Header state
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Contact form ref for emailjs
  const form = useRef<HTMLFormElement | null>(null);

  // Scroll listener for header background
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll helper
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  // Contact form submit using emailjs
  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.current) {
      // Safety check: form ref might be null
      alert("Form is not ready");
      return;
    }

    // NOTE: Replace service ID, template ID and user/public key with your EmailJS values.
    emailjs
      .sendForm(
        "service_cgxcbm9", // <-- your service id
        "template_ygek0mz", // <-- your template id
        form.current,
        "B23BlF0OHyYE8e7Xd" // <-- your public key / user id
      )
      .then(
        () => {
          alert("Message sent successfully!");
          // Reset the form fields
          form.current && form.current.reset();
        },
        (error) => {
          alert("Failed to send the message. Please try again later.");
          console.error("EmailJS error:", error);
        }
      );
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
      description:
        "FarmBazzarAI is a smart digital platform for farmers that integrates AI-powered crop price prediction, digital marketplace, insurance claim management, and loan assistance. The platform is designed with a tri-color theme inspired by the Indian national flag, symbolizing growth, unity, and empowerment for Indian farmers.",
      technologies: ["React", "TypeScript"],
      image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=300&fit=crop",
      liveUrl: "https://farmbazzarai.web.app/",
      githubUrl: "https://github.com/3407Naveen/FarmBazzarAI",
    },
    {
      title: "Bharath-Bazaar",
      description:
        "Bharat Bazar is an AI-powered, voice-first, mobile-friendly, and offline-ready web application that enables rural and digitally disadvantaged vendors to create and share digital product listings using just their voice in regional languages like Hindi, Tamil, and English.🌟",
      technologies: ["HTML", "CSS", "JavaScript", "TypeScript"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      liveUrl: "https://bharat-bazzar.vercel.app/",
      githubUrl: "https://github.com/3407Naveen/BharatBazzar",
    }
  ];

  // Scroll helpers
  const scrollToAbout = () => scrollToSection("about");
  const scrollToProjects = () => scrollToSection("projects");

  return (
    <>
      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
          }`}
      >
        <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div
              className="text-xl font-bold text-white cursor-pointer"
              onClick={() => scrollToSection("home")}
            >
              NAVEEN S
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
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
                {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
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
          <div className="absolute inset-0 bg-[radial-gradient(circle_500px_at_50%_200px,#3b82f6,transparent)]" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                  NAVEEN S
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-slate-300 font-light">
                MERN-Developer
              </p>
            </div>

            <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
              I build robust, scalable server-side systems that power seamless digital
              experiences. With a focus on clean architecture and performance, I develop
              secure, maintainable APIs and backend logic. Driven by reliability and
              efficiency, I turn complex business needs into well-structured backend
              solutions. I blend problem-solving with clean code to deliver fast,
              dependable, and user-centric applications.
            </p>

            <div className="flex justify-center space-x-6">
              <a
                href="https://github.com/3407Naveen"
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 backdrop-blur-sm"
                aria-label="GitHub"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/naveen-s-003633314?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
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
                    "https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=naveens2007@outlook.com";
                  window.open(gmailComposeUrl, "_blank");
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
      <section id="about" className="py-20 bg-white max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">About Me</h2>

        <div className="flex flex-col md:flex-row md:space-x-12 items-center md:items-start">
          {/* Image */}


          {/* Text */}
          <div className="max-w-3xl">
            <p className="mb-6 text-lg text-slate-700">
              I am a passionate MERN developer dedicated to building modern and scalable
              web applications. With expertise in React, Node.js, and other cutting-edge
              technologies, I create efficient and user-friendly digital experiences.
            </p>
            <p className="mb-6 text-lg text-slate-700">
              Outside of coding, I enjoy exploring new tools, contributing to open source,
              and continuously learning to stay on the forefront of web development.
            </p>
            <p className="text-lg text-slate-700">Let’s connect and build something amazing together!</p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="py-20 bg-slate-50 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">Skills</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map(({ icon: Icon, title, skills }) => (
            <div key={title} className="bg-white p-6 rounded-lg shadow-lg flex flex-col">
              <div className="flex items-center space-x-3 mb-6">
                <Icon size={30} className="text-orange-500" />
                <h3 className="text-xl font-semibold text-slate-800">{title}</h3>
              </div>

              <div className="space-y-4 flex-grow">
                {skills.map(({ name, level }) => (
                  <div key={name}>
                    <div className="flex justify-between text-slate-700 mb-1">
                      <span>{name}</span>
                      <span>{level}%</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 bg-white max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">Projects</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {projects.map(({ title, description, technologies, image, liveUrl, githubUrl }) => (
            <div key={title} className="bg-slate-50 rounded-lg shadow-lg overflow-hidden flex flex-col">
              <img src={image} alt={title} className="h-48 w-full object-cover" loading="lazy" />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-semibold text-slate-800 mb-3">{title}</h3>
                <p className="text-slate-700 flex-grow">{description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span key={tech} className="inline-block bg-orange-100 text-orange-700 text-xs font-semibold px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-4">
                  {liveUrl && (
                    <a href={liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-orange-500 hover:text-orange-600 font-semibold">
                      Live <ExternalLink size={16} />
                    </a>
                  )}
                  {githubUrl && (
                    <a href={githubUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-slate-700 hover:text-slate-900 font-semibold">
                      Code <Github size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-slate-50 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-12 text-center">Contact Me</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6 flex flex-col justify-center">
            {contactInfo.map(({ icon: Icon, title, detail, link }) => (
              <div key={title} className="flex items-center space-x-4">
                <div className="bg-orange-100 p-3 rounded-full">
                  <Icon className="text-orange-500" size={24} />
                </div>
                {link ? (
                  <a href={link} className="text-slate-700 font-medium hover:text-orange-500 transition-colors duration-200">
                    {detail}
                  </a>
                ) : (
                  <span className="text-slate-700 font-medium">{detail}</span>
                )}
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <form ref={form} onSubmit={sendEmail} className="bg-white p-8 rounded-lg shadow-lg">
            <div className="mb-4">
              <label htmlFor="from_name" className="block text-slate-700 font-semibold mb-1">
                Name
              </label>
              <input
                type="text"
                id="from_name"
                name="from_name"
                required
                className="w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="from_email" className="block text-slate-700 font-semibold mb-1">
                Email
              </label>
              <input
                type="email"
                id="from_email"
                name="from_email"
                required
                className="w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="subject" className="block text-slate-700 font-semibold mb-1">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                className="w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="message" className="block text-slate-700 font-semibold mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
              />
            </div>

            <button
              type="submit"
              className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center gap-2"
            >
              Send Message <Send size={20} />
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-white text-center text-slate-600 font-semibold">
        Made with <Heart className="inline text-orange-500" size={18} /> by Naveen S
      </footer>
    </>
  );
};

export default App;

