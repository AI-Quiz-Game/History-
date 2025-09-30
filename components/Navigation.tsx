
import React from 'react';

interface NavigationProps {
    onPrev: () => void;
    onNext: () => void;
    isPrevDisabled: boolean;
    isNextDisabled: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ onPrev, onNext, isPrevDisabled, isNextDisabled }) => {
    const buttonBaseClasses = "flex items-center justify-center w-12 h-12 rounded-full bg-red-600 text-white shadow-xl transition transform";
    
    return (
        <div className="absolute bottom-8 right-8 flex space-x-4 z-20">
            {/* Previous Button */}
            <button 
                id="prev-button" 
                onClick={onPrev} 
                disabled={isPrevDisabled}
                className={`${buttonBaseClasses} ${isPrevDisabled ? 'nav-disabled' : 'hover:scale-110'}`}
                title="पिछला प्रश्न"
            >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
            </button>
            
            {/* Next Button */}
            <button 
                id="next-button" 
                onClick={onNext}
                disabled={isNextDisabled}
                className={`${buttonBaseClasses} ${isNextDisabled ? 'nav-disabled' : 'hover:scale-110'}`}
                title="अगला प्रश्न"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
            </button>
        </div>
    );
};

export default Navigation;
