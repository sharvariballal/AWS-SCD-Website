import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playSound } from '../utils/audio';
import { useScrollReveal } from '../hooks/useScrollReveal';

export interface FlashbackPhoto {
  id: string;
  title: string;
  caption: string;
  tag: string;
  date: string;
  url: string;
  stat: string;
}

const flashbackPhotos: FlashbackPhoto[] = [
  {
    id: 'photo-1',
    title: '1,000+ Students Packed Main Stage',
    caption: 'Opening keynote kick-off with AWS community leaders and student builders across Maharashtra.',
    tag: 'KEYNOTE ARENA',
    date: '07 Feb 2026',
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=80',
    stat: '1,000+ Builders',
  },
  {
    id: 'photo-2',
    title: 'Live Architecture & Bedrock Sprint',
    caption: 'Students deployed real production generative AI pipelines on AWS in under 90 minutes.',
    tag: 'HANDS-ON WORKSHOPS',
    date: '07 Feb 2026',
    url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1400&q=80',
    stat: '100% Hands-on',
  },
  {
    id: 'photo-3',
    title: 'AWS Solutions Architects Mentorship',
    caption: '1-on-1 architecture reviews and career guidance from principal engineers and community heroes.',
    tag: 'MENTORSHIP',
    date: '07 Feb 2026',
    url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=80',
    stat: '20+ Mentors',
  },
  {
    id: 'photo-4',
    title: 'Swag Kits & Community Celebrations',
    caption: 'Official heavyweight event tees, stickers, breakfast, and buffet lunch for all attendees.',
    tag: 'BUILDER SWAG',
    date: '07 Feb 2026',
    url: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1400&q=80',
    stat: '100% Meals & Kits',
  },
];

export const PolaroidFlashbackGallery: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const headerRef = useScrollReveal();
  const galleryRef = useScrollReveal();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % flashbackPhotos.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const activePhoto = flashbackPhotos[currentIndex];

  return (
    <section id="community-memories" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-blueprint-grid">
      <div className="max-w-5xl mx-auto">

        {/* Section Header */}
        <div ref={headerRef} className="sr-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-anton text-3xl sm:text-5xl text-white tracking-tight">
              COMMUNITY SCALE &amp; <span className="text-cyan-400">MEMORIES</span>
            </h2>
          </div>

          <div className="text-xs font-mono text-slate-400">
            {currentIndex + 1} of {flashbackPhotos.length}
          </div>
        </div>

        {/* Clean Modern Cinematic Photo Card */}
        <div ref={galleryRef} className="sr-reveal relative rounded-3xl overflow-hidden bg-[#0D1B2A]/90 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-xl">

          {/* Main Visual */}
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-black">
            <AnimatePresence mode="wait">
              <motion.img
                key={activePhoto.id}
                src={activePhoto.url}
                alt={activePhoto.title}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
          </div>

          {/* Dot Indicators */}
          <div className="p-3 bg-[#070415]/80 border-t border-white/5 flex items-center justify-center gap-2">
            {flashbackPhotos.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  playSound('click');
                  setCurrentIndex(i);
                }}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${currentIndex === i ? 'w-6 bg-cyan-400 shadow-[0_0_8px_#22d3ee]' : 'w-2 bg-slate-700 hover:bg-slate-500'
                  }`}
                aria-label={`Go to photo ${i + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
