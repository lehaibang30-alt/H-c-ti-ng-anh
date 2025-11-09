import React from 'react';
import { Page } from '../types';

interface FooterProps {
  currentPage: Page;
  navigateTo: (page: Page) => void;
}

const navItems = [
  { id: 'home', icon: 'fa-home', label: 'Home' },
  { id: 'vocabulary', icon: 'fa-book', label: 'Words' },
  { id: 'grammar', icon: 'fa-graduation-cap', label: 'Grammar' },
  { id: 'games', icon: 'fa-gamepad', label: 'Games' },
  { id: 'announcements', icon: 'fa-bullhorn', label: 'Updates' },
  { id: 'settings', icon: 'fa-cog', label: 'Settings' },
];

const Footer: React.FC<FooterProps> = ({ currentPage, navigateTo }) => {
  const containerClass = `fixed bottom-0 left-0 right-0 bg-[#EBECF0] shadow-[0_-4px_12px_rgba(0,0,0,0.1)] rounded-t-2xl z-20 transition-all duration-300 ${
    // This logic centers the footer within the desktop view container
    document.querySelector('.md\\:max-w-5xl') ? 'md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-5xl' : 'max-w-2xl mx-auto'
  }`;

  return (
    <footer className={containerClass}>
      <div className="flex justify-around p-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => navigateTo(item.id as Page)}
            className={`flex flex-col items-center justify-center w-1/6 h-16 rounded-lg transition-all duration-300 ${
              currentPage === item.id
                ? 'text-[#00BCD4] -translate-y-2 bg-[#EBECF0] shadow-[4px_4px_8px_#c5c5c5,-4px_-4px_8px_#ffffff]'
                : 'text-gray-500'
            }`}
          >
            <i className={`fas ${item.icon} text-xl`}></i>
            <span className="text-xs mt-1 font-semibold">{item.label}</span>
          </button>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
