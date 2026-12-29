import React, { useState, useEffect } from 'react';
import { Menu, X, ExternalLink, MapPin, Calendar } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SBGLogo } from './SBGLogo';
import { TICKETING_CONFIG } from '../config/ticketing';

interface NavbarProps {
  onRegisterClick?: () => void;
  onReplayGate?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onRegisterClick, onReplayGate }) => {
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
    } else if (TICKETING_CONFIG.provider === 'konfhub' && TICKETING_CONFIG.konfhubEventUrl) {
      window.open(TICKETING_CONFIG.konfhubEventUrl, '_blank');
    }
  };

  const handleLogoClick = () => {
    if (onReplayGate) {
      onReplayGate();
    }
    try {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { x: 0.1, y: 0.1 },
        colors: ['#59239C', '#7C4BC9', '#B97BF4', '#F8CCE6', '#FEF3FE'],
      });
    } catch {
      // ignore
    }
  };

  const navLinks = [
    { name: 'City Map', href: '#city-interactive-map' },
    { name: 'Stage & Agenda', href: '#stage-program' },
    { name: 'Passes', href: '#ticket-dispenser' },
    { name: 'Memories', href: '#community-memories' },
    { name: 'Venue', href: '#venue-blueprint' },
    { name: 'FAQ', href: '#faq-studio' },
  ];

  return (
    <>
      {/* Fixed Mobile Hamburger — icon only, transparent bg, always visible */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle navigation menu"
        className="xl:hidden fixed top-3.5 right-4 z-[70] text-ink drop-shadow-[0_2px_8px_rgba(92,84,170,0.25)] hover:text-brand transition-colors focus:outline-none p-1.5 cursor-pointer"
      >
        {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
      </button>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3 bg-glow/75 backdrop-blur-2xl border-b border-brand/20 shadow-[0_4px_25px_rgba(92,84,170,0.25)]'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">

            {/* Logo & Brand with Clear Identity */}
            <a
              href="#hero-studio"
              onClick={handleLogoClick}
              title="Click to return to city gates"
              className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-brand rounded-2xl p-1"
            >
              <SBGLogo size="md" />
              <div className="hidden sm:flex flex-col leading-tight">
                <span className="font-anton text-lg sm:text-xl tracking-wide text-ink uppercase group-hover:text-brand-deep transition-colors">
                  CLOUD CITY
                </span>
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-brand">
                  AWS SBG PICT
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links — Larger & Clearly Legible */}
            <nav className="hidden xl:flex items-center gap-1.5 bg-lilac/10 p-1.5 rounded-full border border-brand/20 backdrop-blur-md">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="px-4 py-2 text-[14px] font-semibold text-plum hover:text-brand-deep hover:bg-lilac/20 rounded-full transition-all duration-200"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* CTA & Controls (SFX Removed) */}
            <div className="flex items-center gap-3 mr-12 xl:mr-0">
              {/* Primary Glowing CTA — Larger & Prominent */}
              <button
                onClick={handleRegisterAction}
                className="relative group hidden sm:inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-sm sm:text-base text-glow bg-gradient-to-r from-brand-deep to-brand shadow-[0_0_20px_rgba(124,75,201,0.45)] hover:shadow-[0_0_30px_rgba(124,75,201,0.7)] hover:scale-105 active:scale-95 transition-all duration-300 border border-brand/25 cursor-pointer overflow-hidden"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                <span>Register Now</span>
                <ExternalLink className="w-4 h-4 text-glow group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Drawer Menu — Larger Touch Targets */}
        {isMobileMenuOpen && (
          <div className="xl:hidden border-b border-brand/20 bg-glow/95 backdrop-blur-2xl shadow-2xl transition-all duration-300">
            <div className="px-5 pt-14 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl text-base font-semibold text-plum hover:text-brand hover:bg-lilac/10 transition-colors"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {link.name}
                </a>
              ))}

              <div className="pt-4 border-t border-brand/20 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleRegisterAction();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-base text-glow bg-gradient-to-r from-brand-deep to-brand shadow-[0_0_20px_rgba(124,75,201,0.4)] cursor-pointer"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  <span>Register Now</span>
                  <ExternalLink className="w-4 h-4" />
                </button>

                <div className="flex justify-center items-center gap-4 pt-2 text-xs text-dusk font-medium">
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-brand" /> Pune</span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-brand" /> 7th Feb 2027</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
