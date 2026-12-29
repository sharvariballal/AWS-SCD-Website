import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SBGLogo } from './SBGLogo';

interface NavbarProps {
  onRegisterClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onRegisterClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleRegisterAction = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.15 },
        colors: ['#59239C', '#7C4BC9', '#B97BF4', '#F8CCE6', '#FEF3FE'],
      });
    } catch {
      // ignore
    }

    if (onRegisterClick) {
      onRegisterClick();
    } else {
      window.open('https://registration-link.com', '_blank', 'noopener,noreferrer');
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Agenda', href: '#agenda' },
    { name: 'Tickets', href: '#tickets' },
    { name: 'Sponsors', href: '#sponsors' },
    { name: 'Venue', href: '#venue' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-glow/90 backdrop-blur-xl border-b border-brand/25 shadow-[0_4px_30px_rgba(92,84,170,0.25)]'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand with SBG PICT (AWS logo removed) */}
          <a
            href="#home"
            className="flex items-center group focus:outline-none focus:ring-2 focus:ring-brand rounded-xl p-1"
          >
            <SBGLogo />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 bg-glow/70 p-1.5 rounded-full border border-brand/25 backdrop-blur-md shadow-md">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-1.5 text-sm font-semibold text-plum hover:text-brand-deep hover:bg-lilac/25 rounded-full transition-all duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            {/* Primary Glowing Purple/Blue CTA */}
            <button
              onClick={handleRegisterAction}
              className="relative group hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-sm text-white bg-gradient-to-r from-brand-deep to-brand hover:from-brand hover:to-brand shadow-[0_0_20px_rgba(124,75,201,0.45)] hover:shadow-[0_0_30px_rgba(124,75,201,0.7)] hover:scale-105 active:scale-95 transition-all duration-300 border border-brand/60 cursor-pointer overflow-hidden"
            >
              <Sparkles className="w-4 h-4 text-glow animate-pulse" />
              <span>Register Now</span>
              <ExternalLink className="w-3.5 h-3.5 text-glow group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2.5 rounded-xl bg-glow border border-brand/25 text-ink hover:bg-lilac/25 transition-colors focus:outline-none focus:ring-2 focus:ring-brand"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-b border-brand/25 bg-glow/98 backdrop-blur-2xl shadow-2xl transition-all duration-300">
          <div className="px-5 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-xl text-base font-semibold text-plum hover:text-brand-deep hover:bg-lilac/25 transition-colors"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-4 border-t border-brand/25 flex flex-col gap-3">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleRegisterAction();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl font-bold text-white bg-gradient-to-r from-brand-deep to-brand shadow-[0_0_20px_rgba(124,75,201,0.4)]"
              >
                <Sparkles className="w-4 h-4 text-glow" />
                <span>Register Now</span>
                <ExternalLink className="w-4 h-4" />
              </button>

              <div className="flex justify-center items-center gap-4 pt-2 text-xs text-brand-deep font-medium">
                <span>📍 Pune</span>
                <span>•</span>
                <span>📅 31st Jan 2027</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
