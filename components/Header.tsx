
import React from 'react';

const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
    </svg>
);

const Header: React.FC = () => {
    return (
        <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm shadow-md z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <div className="flex-shrink-0">
                        <a href="#" className="text-2xl font-bold text-[#3A7BD5]">
                            SmileSync
                        </a>
                    </div>
                    <div className="hidden md:flex items-center space-x-6">
                        <a href="tel:03-1234-5678" className="flex items-center text-gray-700 hover:text-[#3A7BD5] transition-colors">
                            <PhoneIcon />
                            <span className="font-bold text-lg">03-1234-5678</span>
                        </a>
                        <a href="#cta" className="bg-[#F4A261] text-white font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition-all shadow-md">
                            WEB予約
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
