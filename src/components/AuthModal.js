import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useState } from 'react';
import { X, Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
const AuthModal = ({ mode: initialMode, onClose, onSuccess, onModeSwitch }) => {
    const [mode, setMode] = useState(initialMode);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        confirmPassword: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [message, setMessage] = useState(null);
    // Reset internal mode when prop changes
    React.useEffect(() => {
        setMode(initialMode);
    }, [initialMode]);
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setMessage(null);
        try {
            let endpoint = '';
            let body = { email: formData.email };
            const baseUrl = import.meta.env.VITE_API_URL || '/api';
            if (mode === 'signup') {
                endpoint = `${baseUrl}/auth/signup`;
                body.password = formData.password;
                body.name = formData.name;
                if (formData.password !== formData.confirmPassword) {
                    throw new Error("Passwords don't match");
                }
            }
            else if (mode === 'signin') {
                endpoint = `${baseUrl}/auth/signin`;
                body.password = formData.password;
            }
            else if (mode === 'forgot-password') {
                endpoint = `${baseUrl}/auth/forgot-password`;
            }
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body)
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || 'Action failed');
            }
            if (mode === 'forgot-password') {
                setMessage('If an account exists, a password reset link has been sent.');
            }
            else {
                // Store token
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                onSuccess();
            }
        }
        catch (err) {
            setError(err.message || 'An error occurred');
        }
        finally {
            setIsLoading(false);
        }
    };
    const handleChange = (e) => {
        setFormData(Object.assign(Object.assign({}, formData), { [e.target.name]: e.target.value }));
    };
    const getTitle = () => {
        switch (mode) {
            case 'signin': return 'Welcome Back';
            case 'signup': return 'Join Zero AI';
            case 'forgot-password': return 'Reset Password';
        }
    };
    return (_jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4", children: _jsxs("div", { className: "bg-white rounded-xl shadow-2xl w-full max-w-md transform transition-all", children: [_jsxs("div", { className: "flex items-center justify-between p-6 border-b border-gray-200", children: [_jsx("h2", { className: "text-2xl font-bold text-gray-900", children: getTitle() }), _jsx("button", { onClick: onClose, className: "p-2 rounded-lg hover:bg-gray-100 transition-colors", children: _jsx(X, { className: "w-5 h-5 text-gray-500" }) })] }), _jsxs("form", { onSubmit: handleSubmit, className: "p-6 space-y-4", children: [error && (_jsx("div", { className: "bg-red-50 text-red-500 p-3 rounded-lg text-sm", children: error })), message && (_jsx("div", { className: "bg-green-50 text-green-600 p-3 rounded-lg text-sm", children: message })), mode === 'signup' && (_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Full Name" }), _jsxs("div", { className: "relative", children: [_jsx(User, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" }), _jsx("input", { type: "text", name: "name", required: true, value: formData.name, onChange: handleChange, className: "w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors", placeholder: "Enter your full name" })] })] })), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Email Address" }), _jsxs("div", { className: "relative", children: [_jsx(Mail, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" }), _jsx("input", { type: "email", name: "email", required: true, value: formData.email, onChange: handleChange, className: "w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors", placeholder: "Enter your email" })] })] }), mode !== 'forgot-password' && (_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Password" }), _jsxs("div", { className: "relative", children: [_jsx(Lock, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" }), _jsx("input", { type: showPassword ? 'text' : 'password', name: "password", required: true, value: formData.password, onChange: handleChange, className: "w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors", placeholder: "Enter your password", minLength: 6 }), _jsx("button", { type: "button", onClick: () => setShowPassword(!showPassword), className: "absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600", children: showPassword ? _jsx(EyeOff, { className: "w-5 h-5" }) : _jsx(Eye, { className: "w-5 h-5" }) })] })] })), mode === 'signup' && (_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-medium text-gray-700 mb-2", children: "Confirm Password" }), _jsxs("div", { className: "relative", children: [_jsx(Lock, { className: "absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" }), _jsx("input", { type: showPassword ? 'text' : 'password', name: "confirmPassword", required: true, value: formData.confirmPassword, onChange: handleChange, className: "w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors", placeholder: "Confirm your password", minLength: 6 })] })] })), mode === 'signin' && (_jsx("div", { className: "text-right", children: _jsx("button", { type: "button", onClick: () => setMode('forgot-password'), className: "text-sm text-blue-600 hover:text-blue-700 font-medium", children: "Forgot Password?" }) })), _jsx("button", { type: "submit", disabled: isLoading, className: "w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed", children: isLoading ? (_jsxs("div", { className: "flex items-center justify-center", children: [_jsx("div", { className: "animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2" }), "Processing..."] })) : (mode === 'signin' ? 'Sign In' : (mode === 'signup' ? 'Create Account' : 'Send Reset Link')) })] }), _jsx("div", { className: "px-6 pb-6 text-center", children: mode === 'forgot-password' ? (_jsx("button", { onClick: () => setMode('signin'), className: "text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors", children: "Back to Sign In" })) : (_jsxs("p", { className: "text-sm text-gray-600", children: [mode === 'signin' ? "Don't have an account? " : "Already have an account? ", _jsx("button", { onClick: onModeSwitch, className: "text-blue-600 hover:text-blue-700 font-medium transition-colors", children: mode === 'signin' ? 'Sign Up' : 'Sign In' })] })) })] }) }));
};
export default AuthModal;
