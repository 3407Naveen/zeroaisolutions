import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { Menu, User, Settings, LogOut, X, Home, Package, GraduationCap, Info, Mail, Trophy, LayoutDashboard } from 'lucide-react';
import Logo from "../assets/logo.ico";
const Header = ({ currentPage, onPageChange, onAuthClick, onSignOut, isAuthenticated }) => {
    const [showUserMenu, setShowUserMenu] = React.useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
    const userMenuRef = React.useRef(null);
    const menuItems = [
        { id: 'home', label: 'Home', icon: Home },
        { id: 'products', label: 'Products', icon: Package },
        { id: 'education', label: 'Education', icon: GraduationCap },
        { id: 'hackathon', label: 'Hackathon Universe', icon: Trophy },
        { id: 'about', label: 'About Us', icon: Info },
        { id: 'contact', label: 'Contact Us', icon: Mail },
    ];
    // Close user menu when clicking outside
    React.useEffect(() => {
        const handleClickOutside = (event) => {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
                setShowUserMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    const handleNavClick = (pageId) => {
        onPageChange(pageId);
        setIsMobileMenuOpen(false);
    };
    return (_jsxs("header", { className: "fixed top-0 left-0 w-full z-50 bg-white shadow-md border-b border-gray-100", children: [_jsx("div", { className: "w-full px-6 py-4", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("div", { className: "flex-shrink-0 mr-auto", children: _jsx("button", { onClick: () => handleNavClick('home'), className: "flex items-center p-2 rounded-lg hover:bg-gray-100 transition-colors", children: _jsx("img", { src: Logo, alt: "Zero Logo", className: "h-10 w-auto object-contain transform transition duration-300 hover:scale-110 rounded-lg" }) }) }), _jsxs("div", { className: "flex items-center space-x-4 lg:space-x-8", children: [_jsx("nav", { className: "hidden lg:flex items-center space-x-1", children: menuItems.map((item) => {
                                        const Icon = item.icon;
                                        const isActive = currentPage === item.id;
                                        return (_jsxs("button", { onClick: () => handleNavClick(item.id), className: `flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                                                ? 'bg-blue-600 text-white shadow-md'
                                                : 'text-blue-900 hover:bg-blue-50'}`, children: [_jsx(Icon, { className: `w-4 h-4 ${isActive ? 'text-white' : 'text-blue-600'}` }), _jsx("span", { children: item.label })] }, item.id));
                                    }) }), _jsxs("div", { className: "flex items-center space-x-4", children: [isAuthenticated ? (_jsxs("div", { className: "relative", ref: userMenuRef, children: [_jsx("button", { onClick: () => setShowUserMenu(!showUserMenu), "aria-haspopup": "true", "aria-expanded": showUserMenu, className: "flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors", children: _jsx("div", { className: "w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center border-2 border-blue-100", children: _jsx(User, { className: "w-4 h-4 text-white" }) }) }), _jsxs("div", { className: `absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50 transform transition-all duration-200 origin-top-right ${showUserMenu ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`, children: [_jsxs("button", { onClick: () => handleNavClick('dashboard'), className: "flex items-center space-x-2 w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors", children: [_jsx(LayoutDashboard, { className: "w-4 h-4 text-gray-500" }), _jsx("span", { className: "text-sm text-gray-700", children: "Dashboard" })] }), _jsxs("button", { className: "flex items-center space-x-2 w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors", children: [_jsx(Settings, { className: "w-4 h-4 text-gray-500" }), _jsx("span", { className: "text-sm text-gray-700", children: "Settings" })] }), _jsx("hr", { className: "my-1" }), _jsxs("button", { onClick: onSignOut, className: "flex items-center space-x-2 w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors text-red-600", children: [_jsx(LogOut, { className: "w-4 h-4" }), _jsx("span", { className: "text-sm", children: "Sign Out" })] })] })] })) : (_jsxs("div", { className: "hidden lg:flex items-center space-x-3", children: [_jsx("button", { onClick: () => onAuthClick('signin'), className: "px-4 py-2 text-sm font-medium text-blue-900 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors", children: "Sign In" }), _jsx("button", { onClick: () => onAuthClick('signup'), className: "px-4 py-2 text-sm font-medium bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors shadow-md hover:shadow-lg", children: "Sign Up" })] })), _jsx("button", { className: "lg:hidden p-2 text-blue-900 hover:bg-blue-50 rounded-lg ml-2", onClick: () => setIsMobileMenuOpen(!isMobileMenuOpen), children: isMobileMenuOpen ? _jsx(X, {}) : _jsx(Menu, {}) })] })] })] }) }), isMobileMenuOpen && (_jsxs("div", { className: "lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl p-4 flex flex-col space-y-2", children: [menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = currentPage === item.id;
                        return (_jsxs("button", { onClick: () => handleNavClick(item.id), className: `flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${isActive
                                ? 'bg-blue-600 text-white'
                                : 'text-blue-900 hover:bg-blue-50'}`, children: [_jsx(Icon, { className: "w-5 h-5" }), _jsx("span", { className: "font-medium", children: item.label })] }, item.id));
                    }), !isAuthenticated && (_jsxs("div", { className: "pt-4 mt-2 border-t border-gray-100 flex flex-col space-y-3", children: [_jsx("button", { onClick: () => { onAuthClick('signin'); setIsMobileMenuOpen(false); }, className: "w-full px-4 py-3 text-center font-medium text-blue-900 hover:bg-blue-50 rounded-lg", children: "Sign In" }), _jsx("button", { onClick: () => { onAuthClick('signup'); setIsMobileMenuOpen(false); }, className: "w-full px-4 py-3 text-center font-medium bg-blue-900 text-white rounded-lg", children: "Sign Up" })] }))] }))] }));
};
export default Header;
