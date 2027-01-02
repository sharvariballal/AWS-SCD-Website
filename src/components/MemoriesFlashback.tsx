import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MemoryPhoto {
  id: string;
  src: string;
  label: string;
  caption: string;
}

const photos: MemoryPhoto[] = [
  {
    id: 'audience',
    src: '/memories2026/audience.webp',
    label: 'The Audience',
    caption: 'A packed hall of 500+ student builders at SCD 2026.',
  },
  {
    id: 'gathering',
    src: '/memories2026/gathering.webp',
    label: 'Community Gathering',
    caption: 'Networking, learning, and building connections between sessions.',
  },
  {
    id: 'group',
    src: '/memories2026/group.webp',
    label: 'Group Photo',
    caption: 'The whole crew — organisers, speakers, and attendees together.',
  },
  {
    id: 'guests',
    src: '/memories2026/guests.webp',
    label: 'Distinguished Guests',
    caption: 'AWS Community Heroes and industry architects on stage.',
  },
  {
    id: 'stage',
    src: '/memories2026/stage.webp',
    label: 'Main Stage',
    caption: 'Keynotes, lightning talks, and live architecture walkthroughs.',
  },
  {
    id: 'talk',
    src: '/memories2026/talk.webp',
    label: 'Deep-Dive Talk',
    caption: 'Hands-on sessions pushing serverless, GenAI, and Kubernetes to the limit.',
  },
];

/* Violet & paper airmail border matching the Cloud City poster palette */
const airmailStripeStyle = {
  backgroundImage:
    'repeating-linear-gradient(-45deg, #59239C 0px, #59239C 12px, #F9F6FD 12px, #F9F6FD 22px, #9D91B8 22px, #9D91B8 34px, #F9F6FD 34px, #F9F6FD 44px)',
};

export const MemoriesFlashback: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  const activePhoto = photos[currentIndex];
  const padIndex = (n: number) => String(n + 1).padStart(2, '0');

  return (
    <section
      id="community-memories"
      className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-blueprint-grid"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <h2 className="font-anton text-4xl sm:text-5xl text-ink tracking-[-0.01em] leading-[1.08]">
              Moments from Cloud City
            </h2>
            <p className="text-sm sm:text-base text-plum">
              Snapshots from AWS Student Community Day Pune 2026
            </p>
          </div>

          <span className="text-xs font-mono text-dusk tabular-nums self-start sm:self-end shrink-0">
            {padIndex(currentIndex)} / {padIndex(photos.length - 1)}
          </span>
        </div>

        {/* Auto-scrolling Vintage Postcard in violet/paper palette */}
        <div className="rounded-2xl bg-[#F9F6FD] border border-brand/25 overflow-hidden shadow-[0_18px_45px_-12px_rgba(51,51,99,0.28)]">
          {/* Top diagonal violet airmail stripe */}
          <div className="h-2.5 w-full" style={airmailStripeStyle} aria-hidden="true" />

          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch bg-[#F9F6FD]">
            {/* Left: Seamless overlapping crossfade photo frame */}
            <div className="md:col-span-7 relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-brand/15 bg-night">
              <AnimatePresence initial={false}>
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.label}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Right: Divided postcard address & stamp face */}
            <div className="md:col-span-5 md:border-l md:border-dashed md:border-brand/25 md:pl-6 flex flex-col justify-between py-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-brand-deep block">Postcard</span>
                  <span className="text-xs font-mono text-dusk block mt-1">AWS SCD Pune</span>
                </div>

                {/* Circular postmark + postage stamp in brand violet */}
                <div className="flex items-center gap-2 shrink-0">
                  <svg
                    viewBox="0 0 64 40"
                    aria-hidden="true"
                    className="w-12 h-8 text-dusk/60"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.25"
                  >
                    <circle cx="18" cy="20" r="13" />
                    <path d="M31 12 Q38 9 45 12 T59 12" />
                    <path d="M31 20 Q38 17 45 20 T59 20" />
                    <path d="M31 28 Q38 25 45 28 T59 28" />
                  </svg>

                  <div className="w-12 h-14 rounded-sm border border-brand-deep/60 p-1 bg-[#EFEAF7] flex items-center justify-center shrink-0">
                    <div className="w-full h-full border border-dashed border-brand-deep/50 flex flex-col items-center justify-center text-[11px] font-mono text-brand-deep leading-tight tabular-nums">
                      <span>20</span>
                      <span>27</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ruled address lines */}
              <div className="mt-8 space-y-3 text-sm text-plum">
                <div className="border-b border-brand/20 pb-2 flex items-center justify-between gap-2">
                  <span className="font-medium text-ink">{activePhoto.label}</span>
                  <span className="text-xs font-mono text-brand-deep tabular-nums">
                    #{padIndex(currentIndex)}
                  </span>
                </div>
                <div className="border-b border-brand/15 pb-2 text-xs text-plum leading-snug">
                  {activePhoto.caption}
                </div>
                <div className="border-b border-brand/15 pb-2 text-xs font-mono text-dusk">
                  AWS Student Builder Group · PICT
                </div>
                <div className="border-b border-brand/15 pb-2 text-xs font-mono text-dusk">
                  Pune, Maharashtra
                </div>
              </div>
            </div>
          </div>

          {/* Bottom diagonal violet airmail stripe */}
          <div className="h-2.5 w-full" style={airmailStripeStyle} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
