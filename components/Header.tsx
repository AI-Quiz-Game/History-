
import React from 'react';

const Header: React.FC = () => {
    return (
        <>
            {/* Top-Left Corner Ribbon: TRICKS */}
            <div className="ribbon absolute -top-1 -left-1 w-48 h-12 bg-red-600 transform -rotate-45 translate-x-[-58px] translate-y-[20px] shadow-lg z-10">
                <div className="flex items-center justify-center h-full">
                    <span className="text-white text-2xl font-black tracking-wider">TRICKS</span>
                </div>
            </div>

            {/* Top-Right Corner Ribbon: TIPS */}
            <div className="ribbon absolute -top-1 -right-1 w-48 h-12 bg-red-600 transform rotate-45 translate-x-[58px] translate-y-[20px] shadow-lg z-10">
                <div className="flex items-center justify-center h-full">
                    <span className="text-white text-2xl font-black tracking-wider">TIPS</span>
                </div>
            </div>

            {/* Top Center Banner: GK & GS */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 w-[350px] h-[60px] max-w-[50%] z-20">
                <svg viewBox="0 0 350 60" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10 15 L30 5 L320 5 L340 15 L340 45 L320 55 L30 55 L10 45 Z" fill="#FFC700"/>
                    <path d="M12 16 L31 7 L319 7 L338 16 L338 44 L319 53 L31 53 L12 44 Z" fill="#D80000"/>
                    <path d="M40 10 L310 10 L315 15 L315 45 L310 50 L40 50 L35 45 L35 15 Z" fill="#FFC700" />
                    <path d="M42 12 L308 12 L312 16 L312 44 L308 48 L42 48 L38 44 L38 16 Z" fill="#D80000"/>
                    <g transform="translate(175, 2)">
                        <path d="M-10 0 L-20 5 L-15 5 L-5 0 Z" fill="#FFC700" />
                        <path d="M10 0 L20 5 L15 5 L5 0 Z" fill="#FFC700" />
                        <path d="M-5 0 L-10 3 L-7 3 L-2 0 Z" fill="#FFD700" />
                        <path d="M5 0 L10 3 L7 3 L2 0 Z" fill="#FFD700" />
                    </g>
                    <text x="175" y="37" fontFamily="Roboto, sans-serif" fontSize="24" fontWeight="900" fill="white" textAnchor="middle">
                        <tspan>⚡</tspan> इतिहास क्विज़ <tspan>⚡</tspan>
                    </text>
                </svg>
            </div>
        </>
    );
};

export default Header;
