import React from 'react';
import {
  Mail,
  ArrowUp,
  ShieldCheck,
  FileText,
  Calendar,
  MapPin
} from 'lucide-react';
import {
  LinkedInIcon,
  MeetupIcon,
  InstagramIcon,
  LinktreeIcon
} from './BrandIcons';
import { SBGLogo } from './SBGLogo';
import { playSound } from '../utils/audio';

interface FooterProps {
  onOpenCodeOfConduct?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCodeOfConduct }) => {
  const scrollToTop = () => {
    playSound('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-mist text-plum relative border-t border-brand/20 overflow-hidden">
      {/* Decorative top violet line */}
      <div className="h-1 bg-gradient-to-r from-transparent via-brand to-transparent" />

      {/* Subtle background ambient glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blush/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-lilac/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 sm:pr-[76px] min-[1400px]:pr-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Col 1 & 2: Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <SBGLogo />

            <p className="text-sm text-dusk leading-relaxed max-w-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
              AWS Student Builder Group at Pune Institute of Computer Technology (PICT).
              Bridging classroom theory with hands-on cloud innovation, serverless architectures, and real-world builder opportunities.
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: LinkedInIcon, href: 'https://www.linkedin.com/company/aws-cloud-club-pict/posts/', label: 'LinkedIn' },
                { icon: MeetupIcon, href: 'https://www.meetup.com/aws-sbg-at-pune-institute-of-computer-technology/', label: 'Meetup' },
                { icon: InstagramIcon, href: 'https://www.instagram.com/awssbg.pict', label: 'Instagram' },
                { icon: LinktreeIcon, href: 'https://linktr.ee/awssbgpict', label: 'Linktree' },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-xl bg-lilac/20 hover:bg-brand hover:text-glow text-plum flex items-center justify-center transition-all duration-200 border border-brand/20 hover:shadow-[0_0_12px_rgba(124,75,201,0.6)]"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-deep mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
              Summit Exploration
            </h4>
            <ul className="space-y-2.5 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
              <li>
                <a href="#hero-studio" className="hover:text-brand transition-colors">
                  Home &amp; Countdown
                </a>
              </li>
              <li>
                <a href="#city-interactive-map" className="hover:text-brand transition-colors">
                  City Metropolis Map
                </a>
              </li>
              <li>
                <a href="#stage-program" className="hover:text-brand transition-colors">
                  Stage &amp; Agenda
                </a>
              </li>
              <li>
                <a href="#ticket-dispenser" className="hover:text-brand transition-colors">
                  Passes &amp; Tickets
                </a>
              </li>
              <li>
                <a href="#community-memories" className="hover:text-brand transition-colors">
                  Community Memories
                </a>
              </li>
              <li>
                <a href="#venue-blueprint" className="hover:text-brand transition-colors">
                  Venue &amp; Accessibility
                </a>
              </li>
              <li>
                <a href="#faq-studio" className="hover:text-brand transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Resources & Support */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-brand-deep mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
              Event Logistics
            </h4>
            <ul className="space-y-2.5 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
              <li className="text-dusk flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>Sunday, 7th February 2027</span>
              </li>
              <li className="text-dusk flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>Dakkhan Banquet Hall, Pune</span>
              </li>
              <li>
                <a
                  href="mailto:support@aws-sbg-pict.in"
                  className="hover:text-brand transition-colors flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  support@aws-sbg-pict.in
                </a>
              </li>
              {onOpenCodeOfConduct && (
                <li>
                  <button
                    onClick={onOpenCodeOfConduct}
                    className="hover:text-brand transition-colors flex items-center gap-1.5 text-plum text-left cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-brand" />
                    Code of Conduct
                  </button>
                </li>
              )}
              <li>
                <span className="text-xs text-dusk flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-brand" /> PICT Student Chapter
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar & Disclaimer */}
        <div className="pt-8 border-t border-brand/20 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-dusk">
          <div className="max-w-2xl text-center md:text-left">
            <p className="mb-1">
              © 2027 AWS Student Builder Group PICT — Cloud City. All rights reserved.
            </p>
            <p className="text-[11px] text-dusk leading-relaxed">
              Disclaimer: AWS Student Builder Group at PICT is an independent student-run university club.
              Amazon Web Services, AWS, and the AWS smile logo are trademarks of Amazon.com, Inc. or its affiliates.
            </p>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            title="Back to top"
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-lilac/20 hover:bg-lilac/40 text-brand hover:text-brand-deep transition-colors cursor-pointer border border-brand/20 shrink-0"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
      </div>
    </footer>
  );
};
