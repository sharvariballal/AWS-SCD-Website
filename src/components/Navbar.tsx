import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, MapPin, Calendar } from 'lucide-react';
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
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleRegisterAction = () => {
    if (onRegisterClick) {
      onRegisterClick();
    } else if (TICKETING_CONFIG.provider === 'konfhub' && TICKETING_CONFIG.konfhubEventUrl) {
      window.open(TICKETING_CONFIG.konfhubEventUrl, '_blank');
    }
  };

  const navLinks = [
    { name: 'Map', href: '#city-interactive-map' },
    { name: 'Agenda', href: '#stage-program' },
    { name: 'Passes', href: '#ticket-dispenser' },
    { name: 'Memories', href: '#community-memories' },
    { name: 'Venue', href: '#venue-blueprint' },
    { name: 'FAQ', href: '#faq-studio' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-16 border-b transition-colors duration-200 ${
        isScrolled
          ? 'bg-night/95 backdrop-blur-md border-white/12'
          : 'bg-night/80 backdrop-blur-sm border-white/8'
      }`}
    >
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand + region indicator */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#hero-studio"
            onClick={() => onReplayGate?.()}
            title="Replay Cloud City gate"
            className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-lilac shrink-0"
          >
            <SBGLogo size="md" />
            <div className="hidden sm:flex flex-col leading-none gap-1">
              <span className="font-anton text-lg text-sky-ink">Cloud City</span>
              <span className="text-xs font-mono text-sky-dim">AWS SBG PICT</span>
            </div>
          </a>

          <div className="hidden md:inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full bg-white/6 border border-white/12 text-sky-muted text-xs font-mono">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] animate-pulse"
            />
            <span>ap-south-1 (Pune)</span>
          </div>
        </div>

        {/* Quiet navigation links */}
        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="h-9 px-3 inline-flex items-center text-sm font-medium text-sky-muted hover:text-sky-ink hover:bg-white/6 rounded-lg transition-colors duration-150"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRegisterAction}
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-sm font-medium bg-glow text-ink hover:bg-paper-muted active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer"
          >
            <span>Register</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            className="xl:hidden w-9 h-9 inline-flex items-center justify-center rounded-lg text-sky-ink hover:bg-white/8 transition-colors duration-150 cursor-pointer"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden border-b border-white/12 bg-night">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center h-10 px-3 rounded-lg text-sm font-medium text-sky-muted hover:text-sky-ink hover:bg-white/6 transition-colors duration-150"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-4 mt-2 border-t border-white/10 space-y-3">
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleRegisterAction();
                }}
                className="w-full h-11 rounded-lg text-sm font-medium bg-glow text-ink hover:bg-paper-muted flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
              >
                <span>Register</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </button>

              <div className="flex items-center justify-center gap-4 text-xs font-mono text-sky-dim">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Pune
                </span>
                <span className="inline-flex items-center gap-1.5 tabular">
                  <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                  7 Feb 2027
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
