import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import Header from './components/Header';
import AuthModal from './components/AuthModal';
import LoadingScreen from './components/loadingscreen';
import HomePage from './components/Pages/HomePage';
import Dashboard from './components/Dashboard';
import HackathonPage from './components/Pages/HackathonPage';
import ContactPage from './components/Pages/ContactPage';
import AboutPage from './components/Pages/AboutPage';
import EducationPage from './components/Pages/EducationPage ';
import ProductsPage from './components/Pages/ProductsPage';
import PortfolioPage from './components/Pages/PortfolioPage';
function App() {
    const [currentPage, setCurrentPage] = useState('home');
    const [isLoading, setIsLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [showAuthModal, setShowAuthModal] = useState(false);
    const [authMode, setAuthMode] = useState('signin');
    const [currentPortfolio, setCurrentPortfolio] = useState('');
    useEffect(() => {
        // Simulate loading
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500);
        return () => clearTimeout(timer);
    }, []);
    const handleAuthSuccess = () => {
        setIsAuthenticated(true);
        setShowAuthModal(false);
    };
    const handleSignOut = () => {
        setIsAuthenticated(false);
        setCurrentPage('home');
    };
    const handlePortfolioNavigation = (portfolioName) => {
        setCurrentPortfolio(portfolioName);
        setCurrentPage('portfolio');
        // Scroll to top when navigating to portfolio
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const handleBackFromPortfolio = () => {
        setCurrentPage('about');
        setCurrentPortfolio('');
        // Scroll to top when returning to About page
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const renderCurrentPage = () => {
        switch (currentPage) {
            case 'home':
                return _jsx(HomePage, { onNavigate: setCurrentPage, onAuthClick: (mode) => {
                        setAuthMode(mode);
                        setShowAuthModal(true);
                    } });
            case 'products':
                return _jsx(ProductsPage, {});
            case 'education':
                return _jsx(EducationPage, {});
            case 'about':
                return _jsx(AboutPage, { onNavigateToPortfolio: handlePortfolioNavigation });
            case 'contact':
                return _jsx(ContactPage, {});
            case 'hackathon':
                return _jsx(HackathonPage, {});
            case 'portfolio':
                return _jsx(PortfolioPage, { portfolioName: currentPortfolio, onBack: handleBackFromPortfolio });
            case 'dashboard':
                return _jsx(Dashboard, {});
            default:
                return _jsx(HomePage, { onNavigate: setCurrentPage, onAuthClick: (mode) => {
                        setAuthMode(mode);
                        setShowAuthModal(true);
                    } });
        }
    };
    if (isLoading) {
        return _jsx(LoadingScreen, {});
    }
    return (_jsxs("div", { className: "min-h-screen bg-gray-50 flex flex-col", children: [currentPage !== 'portfolio' && (_jsx(Header, { currentPage: currentPage, onPageChange: setCurrentPage, onAuthClick: (mode) => {
                    setAuthMode(mode);
                    setShowAuthModal(true);
                }, onSignOut: handleSignOut, isAuthenticated: isAuthenticated })), _jsx("div", { className: currentPage !== 'portfolio' ? 'flex-1 pt-20' : 'flex-1', children: _jsx("main", { className: "w-full", children: renderCurrentPage() }) }), showAuthModal && (_jsx(AuthModal, { mode: authMode, onClose: () => setShowAuthModal(false), onSuccess: handleAuthSuccess, onModeSwitch: () => setAuthMode(authMode === 'signin' ? 'signup' : 'signin') }))] }));
}
export default App;
