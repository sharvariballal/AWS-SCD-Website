import React from 'react';
import { Mail, ArrowUp, ShieldCheck, FileText, Calendar, MapPin } from 'lucide-react';
import {
  LinkedInIcon,
  MeetupIcon,
  InstagramIcon,
  LinktreeIcon,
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
    <footer className="bg-night text-sky-muted relative border-t border-white/10">
      <div className="relative z-10 sm:pr-[72px] min-[1400px]:pr-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand & mission */}
            <div className="lg:col-span-2 space-y-4">
              <SBGLogo variant="inline" />

              <p className="text-sm text-sky-muted leading-relaxed max-w-sm">
                AWS Student Builder Group at Pune Institute of Computer Technology (PICT). Bridging classroom theory with hands-on cloud engineering and student community events.
              </p>

              <div className="flex items-center gap-2 pt-2">
                {[
                  {
                    icon: LinkedInIcon,
                    href: 'https://www.linkedin.com/company/aws-cloud-club-pict/posts/',
                    label: 'LinkedIn',
                  },
                  {
                    icon: MeetupIcon,
                    href: 'https://www.meetup.com/aws-sbg-at-pune-institute-of-computer-technology/',
                    label: 'Meetup',
                  },
                  {
                    icon: InstagramIcon,
                    href: 'https://www.instagram.com/awssbg.pict',
                    label: 'Instagram',
                  },
                  {
                    icon: LinktreeIcon,
                    href: 'https://linktr.ee/awssbgpict',
                    label: 'Linktree',
                  },
                ].map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="w-9 h-9 rounded-lg bg-surface hover:bg-white/10 text-sky-muted hover:text-sky-ink flex items-center justify-center transition-colors duration-150 border border-white/10"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="text-xs font-mono text-sky-dim mb-4">Explore</h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#hero-studio" className="text-sky-muted hover:text-sky-ink transition-colors duration-150">
                    Home and countdown
                  </a>
                </li>
                <li>
                  <a href="#city-interactive-map" className="text-sky-muted hover:text-sky-ink transition-colors duration-150">
                    City map
                  </a>
                </li>
                <li>
                  <a href="#stage-program" className="text-sky-muted hover:text-sky-ink transition-colors duration-150">
                    Summit agenda
                  </a>
                </li>
                <li>
                  <a href="#ticket-dispenser" className="text-sky-muted hover:text-sky-ink transition-colors duration-150">
                    Boarding passes
                  </a>
                </li>
                <li>
                  <a href="#community-memories" className="text-sky-muted hover:text-sky-ink transition-colors duration-150">
                    Community memories
                  </a>
                </li>
                <li>
                  <a href="#venue-blueprint" className="text-sky-muted hover:text-sky-ink transition-colors duration-150">
                    Venue and transit
                  </a>
                </li>
                <li>
                  <a href="#faq-studio" className="text-sky-muted hover:text-sky-ink transition-colors duration-150">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Event details */}
            <div>
              <h4 className="text-xs font-mono text-sky-dim mb-4">Event details</h4>
              <ul className="space-y-2.5 text-sm">
                <li className="text-sky-muted flex items-center gap-2 tabular">
                  <Calendar className="w-4 h-4 text-sky-dim shrink-0" strokeWidth={1.5} />
                  <span>Sunday, 7 Feb 2027</span>
                </li>
                <li className="text-sky-muted flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-sky-dim shrink-0" strokeWidth={1.5} />
                  <span>Dakkhan Banquet Hall, Pune</span>
                </li>
                <li>
                  <a
                    href="mailto:support@aws-sbg-pict.in"
                    className="text-sky-muted hover:text-sky-ink transition-colors duration-150 flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4 text-sky-dim shrink-0" strokeWidth={1.5} />
                    <span>support@aws-sbg-pict.in</span>
                  </a>
                </li>
                {onOpenCodeOfConduct && (
                  <li>
                    <button
                      onClick={onOpenCodeOfConduct}
                      className="text-sky-muted hover:text-sky-ink transition-colors duration-150 flex items-center gap-2 text-left cursor-pointer"
                    >
                      <FileText className="w-4 h-4 text-sky-dim shrink-0" strokeWidth={1.5} />
                      <span>Code of conduct</span>
                    </button>
                  </li>
                )}
                <li className="text-xs text-sky-dim flex items-center gap-2 pt-1">
                  <ShieldCheck className="w-4 h-4 text-sky-dim shrink-0" strokeWidth={1.5} />
                  <span>PICT Student Chapter</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-sky-dim">
            <div className="max-w-2xl text-center md:text-left">
              <p className="mb-1 text-sky-ink font-medium">
                © 2027 AWS Student Builder Group PICT — Cloud City. All rights reserved.
              </p>
              <p className="leading-relaxed">
                AWS Student Builder Group at PICT is an independent student-run university club. Amazon Web Services, AWS, and the AWS smile logo are trademarks of Amazon.com, Inc. or its affiliates.
              </p>
            </div>

            <button
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              title="Back to top"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-surface hover:bg-white/10 text-sky-ink transition-colors duration-150 cursor-pointer border border-white/10 shrink-0"
            >
              <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
