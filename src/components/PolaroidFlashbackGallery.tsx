import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MemoryPhoto {
  id: string;
  alt: string;
  caption: string;
  url: string;
}

const flashbackPhotos: MemoryPhoto[] = [
  {
    id: 'photo-1',
    alt: 'Student developers gathered at the main stage crowd',
    caption: 'Keynote Plaza crowd',
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'photo-2',
    alt: 'Technical community session on stage',
    caption: 'Technical stage session',
    url: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'photo-3',
    alt: 'Student builders collaborating during sessions',
    caption: 'Builder table discussions',
    url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'photo-4',
    alt: 'Community builders networking together',
    caption: 'Community hallway track',
    url: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1400&q=80',
  },
];

/* Twilight violet & paper airmail border matching the Cloud City palette */
const airmailStripeStyle = {
  backgroundImage:
    'repeating-linear-gradient(-45deg, #59239C 0px, #59239C 12px, #F9F6FD 12px, #F9F6FD 22px, #9D91B8 22px, #9D91B8 34px, #F9F6FD 34px, #F9F6FD 44px)',
};

export function PolaroidFlashbackGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % flashbackPhotos.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  const activePhoto = flashbackPhotos[currentIndex];
  const padIndex = (n: number) => String(n + 1).padStart(2, '0');

  return (
    <section
      id="community-memories"
      className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-blueprint-grid"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <h2 className="font-anton text-4xl sm:text-5xl text-sky-ink tracking-[-0.01em] leading-[1.08]">
              Moments from Cloud City
            </h2>
            <p className="text-sm sm:text-base text-sky-muted">
              Snapshots from previous AWS Student Community Day gatherings in Pune
            </p>
          </div>

          <span className="text-xs font-mono text-sky-dim tabular self-start sm:self-end shrink-0">
            {padIndex(currentIndex)} / {padIndex(flashbackPhotos.length - 1)}
          </span>
        </div>

        {/* Auto-scrolling Vintage Postcard in twilight violet/paper palette */}
        <div className="rounded-2xl bg-glow border border-white/15 overflow-hidden shadow-[0_16px_40px_rgba(8,4,20,0.45)]">
          {/* Top diagonal twilight-violet airmail stripe */}
          <div className="h-2.5 w-full" style={airmailStripeStyle} aria-hidden="true" />

          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch bg-glow">
            {/* Left: Seamless overlapping crossfade photo frame */}
            <div className="md:col-span-7 relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-ink/10 bg-night">
              <AnimatePresence initial={false}>
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.url}
                  alt={activePhoto.alt}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            {/* Right: Divided postcard address & stamp face */}
            <div className="md:col-span-5 md:border-l md:border-dashed md:border-ink/20 md:pl-6 flex flex-col justify-between py-1">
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

                  <div className="w-12 h-14 rounded-sm border border-brand-deep/60 p-1 bg-paper-muted flex items-center justify-center shrink-0">
                    <div className="w-full h-full border border-dashed border-brand-deep/50 flex flex-col items-center justify-center text-[11px] font-mono text-brand-deep leading-tight tabular">
                      <span>20</span>
                      <span>27</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ruled address lines */}
              <div className="mt-8 space-y-3 text-sm text-plum">
                <div className="border-b border-ink/15 pb-2 flex items-center justify-between gap-2">
                  <span className="font-medium text-ink">{activePhoto.caption}</span>
                  <span className="text-xs font-mono text-brand-deep tabular">
                    #{padIndex(currentIndex)}
                  </span>
                </div>
                <div className="border-b border-ink/12 pb-2 text-xs font-mono text-dusk">
                  Dakkhan Banquet Hall
                </div>
                <div className="border-b border-ink/12 pb-2 text-xs font-mono text-dusk">
                  AWS Student Builder Group · PICT
                </div>
                <div className="border-b border-ink/12 pb-2 text-xs font-mono text-dusk">
                  Pune, Maharashtra
                </div>
              </div>
            </div>
          </div>

          {/* Bottom diagonal twilight-violet airmail stripe */}
          <div className="h-2.5 w-full" style={airmailStripeStyle} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
