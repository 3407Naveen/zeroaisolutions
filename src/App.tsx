import { useState, useEffect } from 'react';

import { Zap } from 'lucide-react';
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

export type PageType = 'home' | 'products' | 'education' | 'about' | 'contact' | 'hackathon' | 'portfolio' | 'dashboard';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [currentPortfolio, setCurrentPortfolio] = useState<string>('');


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

  const handlePortfolioNavigation = (portfolioName: string) => {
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
        return <HomePage
          onNavigate={setCurrentPage}
          onAuthClick={(mode) => {
            setAuthMode(mode);
            setShowAuthModal(true);
          }}
        />;
      case 'products':
        return <ProductsPage />;
      case 'education':
        return <EducationPage />;
      case 'about':
        return <AboutPage onNavigateToPortfolio={handlePortfolioNavigation} />;
      case 'contact':
        return <ContactPage />;
      case 'hackathon':
        return <HackathonPage />;
      case 'portfolio':
        return <PortfolioPage portfolioName={currentPortfolio} onBack={handleBackFromPortfolio} />;
      case 'dashboard':
        return <Dashboard />;
      default:
        return <HomePage
          onNavigate={setCurrentPage}
          onAuthClick={(mode) => {
            setAuthMode(mode);
            setShowAuthModal(true);
          }}
        />;
    }
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Fixed Full Width Header - Hidden on portfolio pages */}
      {currentPage !== 'portfolio' && (
        <Header
          currentPage={currentPage}
          onPageChange={setCurrentPage}
          onAuthClick={(mode) => {
            setAuthMode(mode);
            setShowAuthModal(true);
          }}
          onSignOut={handleSignOut}
          isAuthenticated={isAuthenticated}
        />
      )}

      {/* Main Content Area with Top Padding for Fixed Header */}
      <div className={currentPage !== 'portfolio' ? 'flex-1 pt-20' : 'flex-1'}>
        <main className="w-full">
          {renderCurrentPage()}
        </main>
      </div>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuthModal(false)}
          onSuccess={handleAuthSuccess}
          onModeSwitch={() => setAuthMode(authMode === 'signin' ? 'signup' : 'signin')}
        />
      )}


    </div>
  );
}

export default App;