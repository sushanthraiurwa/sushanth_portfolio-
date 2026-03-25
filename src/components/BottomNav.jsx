import React from 'react';
import Icon from './Icon';

const BottomNav = ({ navLinks, activeSection, scrollToSection }) => {
    return (
        <nav className="fixed bottom-4 left-0 right-0 px-4 z-50">
            
            <div className="max-w-md mx-auto flex items-center justify-around 
                            bg-gray-900/60 backdrop-blur-md border border-gray-700 
                            rounded-full py-2">

                {navLinks.map((link) => (
                    <a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(link.id);
                        }}
                        className={`p-3 rounded-full transition-all duration-300 ${
                            activeSection === link.id
                                ? 'bg-indigo-600 text-white'
                                : 'text-gray-400 hover:text-white'
                        }`}
                    >
                        <Icon name={link.icon} className="w-5 h-5" />
                    </a>
                ))}

            </div>

        </nav>
    );
};

export default BottomNav;