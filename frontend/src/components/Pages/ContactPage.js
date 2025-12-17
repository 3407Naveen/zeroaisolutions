import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { Mail, MapPin, Send, MessageSquare } from 'lucide-react';
const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const contactInfo = [
        {
            icon: Mail,
            title: 'Email Us',
            description: 'Send us an email anytime',
            value: 'zero.aisolutions@gmail.com',
            action: 'https://mail.google.com/mail/?view=cm&fs=1&to=zero.aisolutions@gmail.com'
        },
        {
            icon: MapPin,
            title: 'Visit Us',
            description: 'Our headquarters',
            value: 'Chennai, Tamil Nadu',
            action: 'https://www.google.com/maps/search/?api=1&query=Chennai'
        }
    ];
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setFormData({
                name: '',
                email: '',
                company: '',
                subject: '',
                message: ''
            });
            alert('Thank you for your message! We\'ll get back to you soon.');
        }, 2000);
    };
    const handleChange = (e) => {
        setFormData(Object.assign(Object.assign({}, formData), { [e.target.name]: e.target.value }));
    };
    return (_jsxs("div", { className: "min-h-screen bg-gray-50", children: [_jsx("section", { className: "bg-gradient-to-br from-indigo-900 to-blue-900 text-white py-20", children: _jsxs("div", { className: "max-w-7xl mx-auto px-6 text-center", children: [_jsx("h1", { className: "text-5xl font-bold mb-6", children: "Get in Touch" }), _jsx("p", { className: "text-xl text-indigo-200 max-w-3xl mx-auto", children: "Have questions about our AI solutions? We'd love to hear from you. Send us a message and we'll respond as soon as possible." })] }) }), _jsx("section", { className: "py-20 bg-white", children: _jsx("div", { className: "max-w-7xl mx-auto px-6", children: _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-8 mb-16", children: contactInfo.map((info, index) => {
                            const Icon = info.icon;
                            return (_jsxs("a", { href: info.action, target: "_blank", rel: "noopener noreferrer", className: "group p-8 text-center rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300", children: [_jsx("div", { className: "w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors", children: _jsx(Icon, { className: "w-8 h-8 text-blue-600" }) }), _jsx("h3", { className: "text-xl font-bold text-gray-900 mb-2", children: info.title }), _jsx("p", { className: "text-gray-500 text-sm mb-3", children: info.description }), _jsx("p", { className: "text-blue-600 font-semibold", children: info.value })] }, index));
                        }) }) }) }), _jsx("section", { className: "py-20 bg-gray-50", children: _jsx("div", { className: "max-w-4xl mx-auto px-6", children: _jsxs("div", { className: "bg-white rounded-2xl shadow-lg p-8 lg:p-12", children: [_jsxs("div", { className: "text-center mb-10", children: [_jsx(MessageSquare, { className: "w-12 h-12 text-blue-600 mx-auto mb-4" }), _jsx("h2", { className: "text-3xl font-bold text-gray-900 mb-4", children: "Send us a Message" }), _jsx("p", { className: "text-gray-600", children: "Fill out the form below and we'll get back to you within 24 hours" })] }), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [_jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Full Name *" }), _jsx("input", { type: "text", name: "name", required: true, value: formData.name, onChange: handleChange, className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors", placeholder: "Enter your full name" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Email Address *" }), _jsx("input", { type: "email", name: "email", required: true, value: formData.email, onChange: handleChange, className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors", placeholder: "Enter your email" })] })] }), _jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Company (Optional)" }), _jsx("input", { type: "text", name: "company", value: formData.company, onChange: handleChange, className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors", placeholder: "Your company name" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Subject *" }), _jsxs("select", { name: "subject", required: true, value: formData.subject, onChange: handleChange, className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors", children: [_jsx("option", { value: "", children: "Select a subject" }), _jsx("option", { value: "general", children: "General Inquiry" }), _jsx("option", { value: "products", children: "Product Questions" }), _jsx("option", { value: "support", children: "Technical Support" }), _jsx("option", { value: "partnership", children: "Partnership" }), _jsx("option", { value: "careers", children: "Careers" })] })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Message *" }), _jsx("textarea", { name: "message", required: true, rows: 6, value: formData.message, onChange: handleChange, className: "w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none", placeholder: "Tell us how we can help you..." })] }), _jsx("button", { type: "submit", disabled: isSubmitting, className: "w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2", children: isSubmitting ? (_jsxs(_Fragment, { children: [_jsx("div", { className: "animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" }), _jsx("span", { children: "Sending Message..." })] })) : (_jsxs(_Fragment, { children: [_jsx(Send, { className: "w-5 h-5" }), _jsx("span", { children: "Send Message" })] })) })] })] }) }) })] }));
};
export default ContactPage;
