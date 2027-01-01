import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

/* ─── Photo data — audience first ─── */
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

type Dir = 1 | -1;

/* ─── Slide variants — directional, smooth ─── */
const EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

const slideVariants = {
  enter: (dir: Dir) => ({
    x: dir > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.55, ease: EASE },
  },
  exit: (dir: Dir) => ({
    x: dir > 0 ? '-100%' : '100%',
    opacity: 0,
    transition: { duration: 0.45, ease: EASE },
  }),
};

const captionVariants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: 0.25, ease: [0.16, 1, 0.3, 1] as number[] },
  },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
};

export const MemoriesFlashback: React.FC = () => {
  const [index, setIndex]   = useState(0);
  const [dir, setDir]       = useState<Dir>(1);
  const [paused, setPaused] = useState(false);
  const timerRef            = useRef<ReturnType<typeof setInterval> | null>(null);
  const isInView            = useRef(false);
  const sectionEl           = useRef<HTMLElement | null>(null);
  const headerRef           = useScrollReveal();
  const cardRef             = useScrollReveal();

  /* ─── Preload images 300 px before section enters viewport ─── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInView.current) {
          isInView.current = true;
          photos.forEach((p) => { const img = new Image(); img.src = p.src; });
        }
      },
      { rootMargin: '300px' }
    );
    if (sectionEl.current) observer.observe(sectionEl.current);
    return () => observer.disconnect();
  }, []);

  /* ─── Navigate ─── */
  const go = useCallback((d: Dir) => {
    setDir(d);
    setIndex((prev) => (prev + d + photos.length) % photos.length);
    setPaused(true);
  }, []);

  const goTo = useCallback((i: number) => {
    setDir(i > index ? 1 : -1);
    setIndex(i);
    setPaused(true);
  }, [index]);

  /* ─── Resume after 5 s of inactivity ─── */
  useEffect(() => {
    if (!paused) return;
    const t = setTimeout(() => setPaused(false), 5000);
    return () => clearTimeout(t);
  }, [paused]);

  /* ─── Auto-advance every 4 s ─── */
  useEffect(() => {
    if (paused) return;
    timerRef.current = setInterval(() => {
      setDir(1);
      setIndex((prev) => (prev + 1) % photos.length);
    }, 4000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [paused]);

  const current = photos[index];

  return (
    <section
      id="community-memories"
      ref={(el: HTMLElement | null) => { sectionEl.current = el; }}
      className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-blueprint-grid overflow-hidden"
    >
      <div className="max-w-3xl mx-auto">

        {/* ── Header ── */}
        <div
          ref={headerRef}
          className="sr-reveal mb-7 sm:mb-9 flex flex-col sm:flex-row sm:items-end gap-3 justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="h-px w-8 bg-brand" />
              <span
                className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-brand"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Memories
              </span>
            </div>
            <h2 className="font-anton text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight tracking-tight">
              SCD 2026{' '}
              <span className="bg-gradient-to-r from-brand-deep to-lilac bg-clip-text text-transparent">
                Flashback
              </span>
            </h2>
            <p
              className="mt-2 text-sm sm:text-base text-dusk max-w-md leading-relaxed"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Relive moments from last year's Student Community Day
            </p>
          </div>

          {/* counter */}
          <div
            className="flex items-center gap-2 text-xs font-mono text-dusk shrink-0"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            <Camera className="w-3.5 h-3.5 text-brand" />
            <span>
              <span className="text-brand font-bold">{String(index + 1).padStart(2, '0')}</span>
              {' / '}{String(photos.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* ── Carousel card ── */}
        <div
          ref={cardRef}
          className="sr-reveal relative rounded-3xl overflow-hidden bg-ink border border-brand/20 shadow-[0_24px_60px_rgba(92,84,170,0.28)] group"
        >
          {/* Image area */}
          <div className="relative aspect-[3/2] sm:aspect-[16/9] w-full overflow-hidden">
            <AnimatePresence mode="popLayout" custom={dir}>
              <motion.img
                key={current.id}
                src={current.src}
                alt={current.label}
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 w-full h-full object-cover"
                draggable={false}
              />
            </AnimatePresence>

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent pointer-events-none" />

            {/* Caption */}
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id + '-cap'}
                variants={captionVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                className="absolute bottom-0 left-0 right-0 p-4 sm:p-6"
              >
                <p
                  className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-lilac mb-1"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  SCD 2026 · Pune
                </p>
                <h3 className="font-anton text-lg sm:text-2xl text-glow leading-tight mb-1">
                  {current.label}
                </h3>
                <p
                  className="text-sm text-sky/80 leading-snug max-w-lg"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  {current.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Arrows — always visible, centred on image sides */}
            <button
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-ink/60 hover:bg-brand/80 border border-glow/20 hover:border-brand/60 backdrop-blur-sm flex items-center justify-center text-glow transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer shadow-[0_0_16px_rgba(124,75,201,0.4)]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-ink/60 hover:bg-brand/80 border border-glow/20 hover:border-brand/60 backdrop-blur-sm flex items-center justify-center text-glow transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer shadow-[0_0_16px_rgba(124,75,201,0.4)]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dot indicators — full width below image */}
          <div className="flex items-center justify-center gap-2.5 px-4 py-3.5 bg-ink/80 backdrop-blur-sm border-t border-glow/10">
            {photos.map((p, i) => (
              <button
                key={p.id}
                onClick={() => goTo(i)}
                aria-label={`Go to ${p.label}`}
                className={`rounded-full transition-all duration-300 cursor-pointer ${
                  i === index
                    ? 'w-6 h-2 bg-brand shadow-[0_0_8px_#B97BF4]'
                    : 'w-2 h-2 bg-lilac/40 hover:bg-lilac/70'
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
