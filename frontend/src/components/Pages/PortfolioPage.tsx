import React from 'react';
import { ArrowLeft } from 'lucide-react';

// Import all portfolio components
import NaveenPortfolio from '../portfolio/naveen';
import TarunDBPortfolio from '../portfolio/tarundesu';
import TharunSPortfolio from '../portfolio/tharuns';
import SamyukthaPortfolio from '../portfolio/samyuktha';
import SheerinPortfolio from '../portfolio/sheerin';
import VishvaPortfolio from '../portfolio/vishva';
import AkashPortfolio from '../portfolio/akash';
import SivaPortfolio from '../portfolio/sivasujeeth';
import SanthoshPortfolio from '../portfolio/santhosh';

interface PortfolioPageProps {
    portfolioName: string;
    onBack: () => void;
}

const PortfolioPage: React.FC<PortfolioPageProps> = ({ portfolioName, onBack }) => {
    const renderPortfolio = () => {
        switch (portfolioName.toLowerCase()) {
            case 'naveen':
                return <NaveenPortfolio />;
            case 'tarun':
                return <TarunDBPortfolio />;
            case 'tharun':
                return <TharunSPortfolio />;
            case 'samyuktha':
                return <SamyukthaPortfolio />;
            case 'sheerin':
                return <SheerinPortfolio />;
            case 'vishva':
                return <VishvaPortfolio />;
            case 'akash':
                return <AkashPortfolio />;
            case 'siva':
                return <SivaPortfolio />;
            case 'santhosh':
                return <SanthoshPortfolio />;
            default:
                return (
                    <div className="min-h-screen flex items-center justify-center bg-gray-50">
                        <div className="text-center">
                            <h1 className="text-4xl font-bold text-gray-900 mb-4">Portfolio Not Found</h1>
                            <p className="text-gray-600 mb-8">The portfolio you're looking for doesn't exist.</p>
                            <button
                                onClick={onBack}
                                className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
                            >
                                Go Back
                            </button>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="relative">
            {/* Back Button - Fixed at top */}
            <button
                onClick={onBack}
                className="fixed top-24 left-6 z-50 bg-white hover:bg-gray-100 text-gray-800 px-4 py-2 rounded-lg shadow-lg transition-all duration-200 flex items-center gap-2 border border-gray-200"
            >
                <ArrowLeft size={20} />
                <span className="font-medium">Back to About</span>
            </button>

            {/* Portfolio Content */}
            {renderPortfolio()}
        </div>
    );
};

export default PortfolioPage;
