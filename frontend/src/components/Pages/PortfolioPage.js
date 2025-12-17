import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
const PortfolioPage = ({ portfolioName, onBack }) => {
    const renderPortfolio = () => {
        switch (portfolioName.toLowerCase()) {
            case 'naveen':
                return _jsx(NaveenPortfolio, {});
            case 'tarun':
                return _jsx(TarunDBPortfolio, {});
            case 'tharun':
                return _jsx(TharunSPortfolio, {});
            case 'samyuktha':
                return _jsx(SamyukthaPortfolio, {});
            case 'sheerin':
                return _jsx(SheerinPortfolio, {});
            case 'vishva':
                return _jsx(VishvaPortfolio, {});
            case 'akash':
                return _jsx(AkashPortfolio, {});
            case 'siva':
                return _jsx(SivaPortfolio, {});
            case 'santhosh':
                return _jsx(SanthoshPortfolio, {});
            default:
                return (_jsx("div", { className: "min-h-screen flex items-center justify-center bg-gray-50", children: _jsxs("div", { className: "text-center", children: [_jsx("h1", { className: "text-4xl font-bold text-gray-900 mb-4", children: "Portfolio Not Found" }), _jsx("p", { className: "text-gray-600 mb-8", children: "The portfolio you're looking for doesn't exist." }), _jsx("button", { onClick: onBack, className: "bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors", children: "Go Back" })] }) }));
        }
    };
    return (_jsxs("div", { className: "relative", children: [_jsxs("button", { onClick: onBack, className: "fixed top-24 left-6 z-50 bg-white hover:bg-gray-100 text-gray-800 px-4 py-2 rounded-lg shadow-lg transition-all duration-200 flex items-center gap-2 border border-gray-200", children: [_jsx(ArrowLeft, { size: 20 }), _jsx("span", { className: "font-medium", children: "Back to About" })] }), renderPortfolio()] }));
};
export default PortfolioPage;
