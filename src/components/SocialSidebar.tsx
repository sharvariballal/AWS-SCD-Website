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
      aria-label="Social media links"
      className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-1 p-1.5 rounded-xl bg-night/90 backdrop-blur-md border border-lilac/40 shadow-[0_8px_24px_rgba(8,4,20,0.4)]"
    >
      {socialLinks.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit our ${item.name}`}
            className="group relative w-9 h-9 rounded-lg flex items-center justify-center text-sky-ink hover:text-glow hover:bg-brand-deep transition-colors duration-150"
          >
            <Icon className="w-4 h-4" />

            <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-md bg-night border border-lilac/35 text-sky-ink text-xs font-medium whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150">
              {item.name}
            </span>
          </a>
        );
      })}
    </aside>
  );
};
