import React from 'react';
import {
  Home,
  Package,
  GraduationCap,
  Info,
  Mail,
  Trophy,
  LayoutDashboard,
  ChevronRight,
  ChevronLeft,
  X,
  ArrowUpDown
} from 'lucide-react';
import type { PageType } from '../App';

interface SidebarProps {
  isCollapsed: boolean;
  currentPage: PageType;
  onPageChange: (page: PageType) => void;
  isAuthenticated: boolean;
  onToggle: () => void;
}

// Reusable Sidebar Item Component
interface SidebarItemProps {
  label: string;
  Icon: React.FC<any>;
  isActive: boolean;
  onClick: () => void;
  activeColor?: 'blue' | 'green';
  isCollapsed: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({
  label,
  Icon,
  isActive,
  onClick,
  activeColor = 'blue',
  isCollapsed
}) => (
  <button
    onClick={onClick}
    title={isCollapsed ? label : undefined}
    className={`flex items-center ${isCollapsed ? 'justify-center px-2' : 'px-4 space-x-3'} py-3 rounded-lg text-left transition-all duration-200 group w-full ${isActive
      ? `bg-${activeColor}-600 text-white shadow-md border border-white/10`
      : `text-blue-100 hover:bg-white/10 hover:text-white`
      }`}
    aria-current={isActive ? 'page' : undefined}
  >
    <Icon
      className={`w-6 h-6 min-w-[24px] ${isActive ? 'text-white' : `text-blue-200 group-hover:text-white`
        }`}
    />
    <span className={`font-medium whitespace-nowrap overflow-hidden transition-all duration-300 ${isCollapsed ? 'w-0 opacity-0 hidden' : 'w-auto opacity-100 block'
      }`}>
      {label}
    </span>
    {!isCollapsed && (
      <ChevronRight
        className={`w-4 h-4 ml-auto transition-transform ${isActive ? 'text-white rotate-90' : `text-blue-300 group-hover:text-white`
          }`}
      />
    )}
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({
  isCollapsed,
  currentPage,
  onPageChange,
  isAuthenticated,
  onToggle
}) => {
  const menuItems = [
    { id: 'home' as PageType, label: 'Home', icon: Home },
    { id: 'products' as PageType, label: 'Products', icon: Package },
    { id: 'education' as PageType, label: 'Education', icon: GraduationCap },
    { id: 'hackathon' as PageType, label: 'Hackathon Universe', icon: Trophy },
    { id: 'about' as PageType, label: 'About Us', icon: Info },
    { id: 'contact' as PageType, label: 'Contact Us', icon: Mail },
  ];

  const dashboardItem = {
    id: 'dashboard' as PageType,
    label: 'Dashboard',
    icon: LayoutDashboard,
  };

  const handleItemClick = (pageId: PageType) => {
    onPageChange(pageId);
  };

  return (
    <aside
      className={`bg-gradient-to-b from-blue-900 to-indigo-900 shadow-xl transition-all duration-300 ease-in-out border-r border-white/10 ${isCollapsed ? 'w-16' : 'w-64'
        }`}
    >
      <div className="flex flex-col h-full overflow-hidden">
        {/* Header */}
        <div className={`flex items-center ${isCollapsed ? 'justify-center px-2' : 'justify-between px-6'} py-6 border-b border-white/10 h-20`}>
          {!isCollapsed && (
            <h2 className="text-xl font-semibold text-white whitespace-nowrap">Navigation</h2>
          )}
        </div>

        {/* Menu Items */}
        <nav className="flex-1 px-3 py-6 overflow-y-auto overflow-x-hidden">
          <ul className="space-y-2">
            {menuItems.map(item => (
              <li key={item.id}>
                <SidebarItem
                  label={item.label}
                  Icon={item.icon}
                  isActive={currentPage === item.id}
                  onClick={() => handleItemClick(item.id)}
                  isCollapsed={isCollapsed}
                />
              </li>
            ))}
          </ul>

          {/* Dashboard Section (only if authenticated) */}
          {isAuthenticated && (
            <div className="mt-8">
              {!isCollapsed && (
                <div className="px-4 mb-3">
                  <h3 className="text-xs font-semibold text-blue-300 uppercase tracking-wide whitespace-nowrap">
                    User Area
                  </h3>
                </div>
              )}
              <ul className="space-y-2">
                <li>
                  <SidebarItem
                    label={dashboardItem.label}
                    Icon={dashboardItem.icon}
                    isActive={currentPage === dashboardItem.id}
                    onClick={() => handleItemClick(dashboardItem.id)}
                    activeColor="green"
                    isCollapsed={isCollapsed}
                  />
                </li>
              </ul>
            </div>
          )}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/10">
          {isCollapsed ? (
            <div className="flex justify-center">
              <Info size={16} className="text-blue-300" />
            </div>
          ) : (
            <div className="text-xs text-blue-300 text-center whitespace-nowrap">
              © 2025 Zero AI Solution
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
