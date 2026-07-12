import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.querySelector('#home');
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="w-full flex flex-col md:flex-row justify-between items-center px-6 md:px-16 py-6 border-t border-white/5 bg-[#0d0e12] mt-16 z-10 relative gap-4">
      {/* Brand logo */}
      <a
        href="#home"
        onClick={handleScrollToTop}
        className="font-display text-sm font-bold uppercase tracking-widest text-primary hover:text-white transition-colors"
      >
        DUSHANT
      </a>

      {/* Copyright info */}
      <div className="text-xs text-text-secondary">
        © {currentYear} Dushant. All rights reserved. Nagpur CSE Portfolio Systems
      </div>

      {/* Quick Links */}
      <div className="flex gap-6 text-xs text-text-secondary">
        <a href="https://github.com/dushant2301" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/dushant-sewatkar/" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
