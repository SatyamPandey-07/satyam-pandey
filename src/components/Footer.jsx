import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-8 border-t border-white/10 relative z-10 bg-black/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-400 text-sm">
          &copy; {currentYear} Satyam Pandey. All rights reserved.
        </p>
        
        <div className="flex items-center gap-6 text-sm text-gray-500">
          <span>Built with React & Tailwind</span>
          <span className="hidden sm:inline">&bull;</span>
          <span>Designed with absolute perfection</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
