import React from 'react';
import {
  Zap, Menu, User, Settings, LogOut, X,
  Home, Package, GraduationCap, Info, Mail, Trophy, LayoutDashboard
} from 'lucide-react';
import Logo from "../assets/logo.ico";

export type PageType = 'home' | 'products' | 'education' | 'about' | 'contact' | 'hackathon' | 'portfolio' | 'dashboard';

interface HeaderProps {
  currentPage: PageType;
  onPageChange: (page: PageType) => void;
  onAuthClick: (mode: 'signin' | 'signup') => void;
  onSignOut: () => void;
  isAuthenticated: boolean;
}

const Header: React.FC<HeaderProps> = ({
  currentPage,
  onPageChange,
  onAuthClick,
  onSignOut,
  isAuthenticated
}) => {
  const [showUserMenu, setShowUserMenu] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const userMenuRef = React.useRef<HTMLDivElement>(null);

  const menuItems = [
    { id: 'home' as PageType, label: 'Home', icon: Home },
    { id: 'products' as PageType, label: 'Products', icon: Package },
    { id: 'education' as PageType, label: 'Education', icon: GraduationCap },
    { id: 'hackathon' as PageType, label: 'Hackathon Universe', icon: Trophy },
    { id: 'about' as PageType, label: 'About Us', icon: Info },
    { id: 'contact' as PageType, label: 'Contact Us', icon: Mail },
  ];

  // Close user menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleNavClick = (pageId: PageType) => {
    onPageChange(pageId);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md border-b border-gray-100">
      <div className="w-full px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo Container - Repositioned to left with auto margin */}
          <div className="flex-shrink-0 mr-auto">
            <button onClick={() => handleNavClick('home')} className="flex items-center p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <img
                src={Logo}
                alt="Zero Logo"
                className="h-10 w-auto object-contain transform transition duration-300 hover:scale-110 rounded-lg"
              />
            </button>
          </div>

          {/* Right Side Group: Navigation + Auth */}
          <div className="flex items-center space-x-4 lg:space-x-8">
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-blue-900 hover:bg-blue-50'
                      }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-blue-600'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Auth & Mobile Toggle */}
            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    aria-haspopup="true"
                    aria-expanded={showUserMenu}
                    className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center border-2 border-blue-100">
                      <User className="w-4 h-4 text-white" />
                    </div>
                  </button>

                  {/* Dropdown */}
                  <div
                    className={`absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50 transform transition-all duration-200 origin-top-right ${showUserMenu ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
                  >
                    <button
                      onClick={() => handleNavClick('dashboard')}
                      className="flex items-center space-x-2 w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-700">Dashboard</span>
                    </button>
                    <button className="flex items-center space-x-2 w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors">
                      <Settings className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-700">Settings</span>
                    </button>
                    <hr className="my-1" />
                    <button
                      onClick={onSignOut}
                      className="flex items-center space-x-2 w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors text-red-600"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm">Sign Out</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="hidden lg:flex items-center space-x-3">
                  <button
                    onClick={() => onAuthClick('signin')}
                    className="px-4 py-2 text-sm font-medium text-blue-900 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => onAuthClick('signup')}
                    className="px-4 py-2 text-sm font-medium bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors shadow-md hover:shadow-lg"
                  >
                    Sign Up
                  </button>
                </div>
              )}

              {/* Mobile Menu Toggle */}
              <button
                className="lg:hidden p-2 text-blue-900 hover:bg-blue-50 rounded-lg ml-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl p-4 flex flex-col space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-blue-900 hover:bg-blue-50'
                  }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
          {!isAuthenticated && (
            <div className="pt-4 mt-2 border-t border-gray-100 flex flex-col space-y-3">
              <button
                onClick={() => { onAuthClick('signin'); setIsMobileMenuOpen(false); }}
                className="w-full px-4 py-3 text-center font-medium text-blue-900 hover:bg-blue-50 rounded-lg"
              >
                Sign In
              </button>
              <button
                onClick={() => { onAuthClick('signup'); setIsMobileMenuOpen(false); }}
                className="w-full px-4 py-3 text-center font-medium bg-blue-900 text-white rounded-lg"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
