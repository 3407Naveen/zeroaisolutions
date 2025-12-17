import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Home, Package, GraduationCap, Info, Mail, Trophy, LayoutDashboard, ChevronRight } from 'lucide-react';
const SidebarItem = ({ label, Icon, isActive, onClick, activeColor = 'blue', isCollapsed }) => (_jsxs("button", { onClick: onClick, title: isCollapsed ? label : undefined, className: `flex items-center ${isCollapsed ? 'justify-center px-2' : 'px-4 space-x-3'} py-3 rounded-lg text-left transition-all duration-200 group w-full ${isActive
        ? `bg-${activeColor}-600 text-white shadow-md border border-white/10`
        : `text-blue-100 hover:bg-white/10 hover:text-white`}`, "aria-current": isActive ? 'page' : undefined, children: [_jsx(Icon, { className: `w-6 h-6 min-w-[24px] ${isActive ? 'text-white' : `text-blue-200 group-hover:text-white`}` }), _jsx("span", { className: `font-medium whitespace-nowrap overflow-hidden transition-all duration-300 ${isCollapsed ? 'w-0 opacity-0 hidden' : 'w-auto opacity-100 block'}`, children: label }), !isCollapsed && (_jsx(ChevronRight, { className: `w-4 h-4 ml-auto transition-transform ${isActive ? 'text-white rotate-90' : `text-blue-300 group-hover:text-white`}` }))] }));
const Sidebar = ({ isCollapsed, currentPage, onPageChange, isAuthenticated, onToggle }) => {
    const menuItems = [
        { id: 'home', label: 'Home', icon: Home },
        { id: 'products', label: 'Products', icon: Package },
        { id: 'education', label: 'Education', icon: GraduationCap },
        { id: 'hackathon', label: 'Hackathon Universe', icon: Trophy },
        { id: 'about', label: 'About Us', icon: Info },
        { id: 'contact', label: 'Contact Us', icon: Mail },
    ];
    const dashboardItem = {
        id: 'dashboard',
        label: 'Dashboard',
        icon: LayoutDashboard,
    };
    const handleItemClick = (pageId) => {
        onPageChange(pageId);
    };
    return (_jsx("aside", { className: `bg-gradient-to-b from-blue-900 to-indigo-900 shadow-xl transition-all duration-300 ease-in-out border-r border-white/10 ${isCollapsed ? 'w-16' : 'w-64'}`, children: _jsxs("div", { className: "flex flex-col h-full overflow-hidden", children: [_jsx("div", { className: `flex items-center ${isCollapsed ? 'justify-center px-2' : 'justify-between px-6'} py-6 border-b border-white/10 h-20`, children: !isCollapsed && (_jsx("h2", { className: "text-xl font-semibold text-white whitespace-nowrap", children: "Navigation" })) }), _jsxs("nav", { className: "flex-1 px-3 py-6 overflow-y-auto overflow-x-hidden", children: [_jsx("ul", { className: "space-y-2", children: menuItems.map(item => (_jsx("li", { children: _jsx(SidebarItem, { label: item.label, Icon: item.icon, isActive: currentPage === item.id, onClick: () => handleItemClick(item.id), isCollapsed: isCollapsed }) }, item.id))) }), isAuthenticated && (_jsxs("div", { className: "mt-8", children: [!isCollapsed && (_jsx("div", { className: "px-4 mb-3", children: _jsx("h3", { className: "text-xs font-semibold text-blue-300 uppercase tracking-wide whitespace-nowrap", children: "User Area" }) })), _jsx("ul", { className: "space-y-2", children: _jsx("li", { children: _jsx(SidebarItem, { label: dashboardItem.label, Icon: dashboardItem.icon, isActive: currentPage === dashboardItem.id, onClick: () => handleItemClick(dashboardItem.id), activeColor: "green", isCollapsed: isCollapsed }) }) })] }))] }), _jsx("div", { className: "p-4 border-t border-white/10", children: isCollapsed ? (_jsx("div", { className: "flex justify-center", children: _jsx(Info, { size: 16, className: "text-blue-300" }) })) : (_jsx("div", { className: "text-xs text-blue-300 text-center whitespace-nowrap", children: "\u00A9 2025 Zero AI Solution" })) })] }) }));
};
export default Sidebar;
