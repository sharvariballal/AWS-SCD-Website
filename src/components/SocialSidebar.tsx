import React from 'react';
import {
  LinkedInIcon,
  MeetupIcon,
  InstagramIcon,
  LinktreeIcon,
} from './BrandIcons';

interface SocialLink {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  url: string;
}

const socialLinks: SocialLink[] = [
  {
    name: 'LinkedIn',
    icon: LinkedInIcon,
    url: 'https://www.linkedin.com/company/aws-cloud-club-pict/posts/',
  },
  {
    name: 'Meetup',
    icon: MeetupIcon,
    url: 'https://www.meetup.com/aws-sbg-at-pune-institute-of-computer-technology/',
  },
  {
    name: 'Instagram',
    icon: InstagramIcon,
    url: 'https://www.instagram.com/awssbg.pict',
  },
  {
    name: 'Linktree',
    icon: LinktreeIcon,
    url: 'https://linktr.ee/awssbgpict',
  },
];

export const SocialSidebar: React.FC = () => {
  return (
    <aside
      aria-label="Social media quick links"
      className="fixed right-3 min-[1400px]:right-4 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-2.5 p-2 rounded-2xl bg-glow/85 backdrop-blur-xl border border-brand/20 shadow-[0_10px_30px_rgba(92,84,170,0.25)] transition-all duration-300"
    >
      {/* Decorative top micro LED */}
      <div className="w-1.5 h-1.5 rounded-full bg-brand shadow-[0_0_8px_#B97BF4] animate-pulse my-0.5" />

      {socialLinks.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit our ${item.name}`}
            className="group relative p-2 rounded-xl text-dusk hover:text-brand hover:bg-lilac/20 transition-all duration-300 hover:scale-110 hover:shadow-[0_0_16px_rgba(124,75,201,0.55)] border border-transparent hover:border-brand/60"
          >
            <Icon className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />

            {/* Micro tooltip label */}
            <span className="absolute right-full mr-3.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-brand-deep border border-brand/20 text-glow text-[11px] font-mono whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 shadow-xl">
              {item.name}
            </span>
          </a>
        );
      })}

      {/* Decorative bottom micro LED */}
      <div className="w-1.5 h-1.5 rounded-full bg-brand shadow-[0_0_8px_#B97BF4] my-0.5" />
    </aside>
  );
};
