import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Blog', href: '#blog' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-4 md:px-8">
      <nav
        className={`mx-auto w-full max-w-5xl flex justify-between items-center px-6 py-3 rounded-full border transition-all duration-300 ${
          scrolled
            ? 'bg-[#151A22]/90 backdrop-blur-3xl border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            : 'bg-[#141923]/70 backdrop-blur-xl border-white/5 shadow-[0_4px_20px_rgba(0,0,0,0.2)]'
        }`}
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleScrollTo(e, '#home')}
          className="font-display text-xl md:text-2xl font-bold tracking-tighter text-white hover:text-primary transition-colors"
        >
          DUSHANT SEWATKAR
        </a>

        {/* Desktop navigation */}
        <div className="hidden md:flex gap-6 items-center">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className={`text-sm tracking-wide font-medium hover:text-primary transition-all duration-200 relative py-1 ${
                  isActive
                    ? 'text-primary'
                    : 'text-on-surface-variant'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full" />
                )}
              </a>
            );
          })}
        </div>

        {/* Contact CTA */}
        <a
          href="#contact"
          onClick={(e) => handleScrollTo(e, '#contact')}
          className="hidden md:flex items-center gap-2 bg-primary text-on-primary px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-primary/95 transition-all duration-200 shadow-[0_0_15px_rgba(173,198,255,0.3)] hover:shadow-[0_0_25px_rgba(173,198,255,0.5)] hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Contact</span>
          <ArrowRight className="w-4 h-4" />
        </a>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-white p-1 hover:bg-white/5 rounded-full transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile drop-down overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-4 right-4 z-40 bg-[#151A22]/95 backdrop-blur-3xl border border-white/10 p-6 rounded-2xl shadow-2xl flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-250">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className={`text-base font-medium py-2 px-3 rounded-lg hover:bg-white/5 transition-colors ${
                    isActive ? 'text-primary bg-primary/10' : 'text-on-surface-variant'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="h-[1px] bg-white/10 my-1" />
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, '#contact')}
            className="flex items-center justify-center gap-2 bg-primary text-on-primary py-3 rounded-xl text-sm font-semibold hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(173,198,255,0.3)]"
          >
            <span>Contact Me</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </header>
  );
}
