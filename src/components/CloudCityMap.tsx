import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { DoorOpen, Mic2, Coffee, Gamepad2, MapPin, X } from 'lucide-react';
import { playSound } from '../utils/audio';

interface DistrictData {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  icon: React.FC<{ className?: string }>;
  x: number; // where the pin touches the building, as a % of the artwork width
  y: number; // same, as a % of the artwork height
  description: string;
  perks: string[];
  color: string;
}

const districts: DistrictData[] = [
  {
    id: 'district-keynote',
    name: 'Keynote Plaza',
    shortName: 'Keynote Plaza',
    tagline: 'Keynotes, architecture deep dives, and firesides',
    icon: Mic2,
    x: 50,
    y: 29.2,
    description:
      'The central stage district of Cloud City, where AWS Community Heroes, Solutions Architects, and student speakers take the main stage for technical deep dives.',
    perks: [
      'Keynotes from AWS Community Heroes and Solutions Architects',
      'Live generative AI and serverless architecture demonstrations',
      'Interactive stage Q&A and AMA sessions',
    ],
    color: '#59239C',
  },
  {
    id: 'district-arcade',
    name: 'Cloud Arcade',
    shortName: 'Cloud Arcade',
    tagline: 'Cloud sandboxes, quizzes, and mentor stalls',
    icon: Gamepad2,
    x: 66.6,
    y: 41,
    description:
      'An interactive tech zone inside Cloud City featuring live AWS demos, cloud challenge booths, and architecture conversations with mentors.',
    perks: [
      'Hands-on AWS cloud sandboxes and interactive service demos',
      'Architecture quizzes, cloud puzzles, and challenge stalls',
      'On-floor mentorship and project reviews with Solutions Architects',
    ],
    color: '#7C4BC9',
  },
  {
    id: 'district-welcome',
    name: 'Welcome Gate',
    shortName: 'Welcome Gate',
    tagline: 'QR pass check-in and attendee badging',
    icon: DoorOpen,
    x: 50,
    y: 65,
    description:
      'Your arrival gateway into Cloud City. Scan your digital pass to verify entry, pick up your event badge, and collect your builder swag kit at the end of the event.',
    perks: [
      'Fast QR code check-in and attendee badge pickup at entry',
      'On-site registration helpdesk and volunteer wayfinding',
      'Official Cloud City builder swag kit distributed at closing',
    ],
    color: '#43355E',
  },
  {
    id: 'district-cafe',
    name: 'Dining Commons',
    shortName: 'Dining Commons',
    tagline: 'Complimentary lunch and community networking',
    icon: Coffee,
    x: 16,
    y: 42.6,
    description:
      'Step away from the sessions to recharge over a complimentary lunch break and connect with fellow student builders and speakers before the afternoon track.',
    perks: [
      'Complimentary lunch break included with every summit pass',
      'Relaxed open seating to take a breather between talks',
      'Casual networking tables with speakers and community peers',
    ],
    color: '#2C1F4A',
  },
];

const ZOOM = 1.45;

// Roads and the spire's halo, traced over the 1156x864 artwork. Lights travel along them.
const LIGHT_PATHS = [
  { d: 'M578 860 L578 450', duration: 7, delay: 0 },
  { d: 'M0 716 L165 640 Q215 632 262 596 L425 500', duration: 9, delay: -3 },
  { d: 'M1120 862 L905 742 Q800 690 775 648 Q762 612 850 602', duration: 10, delay: -5 },
  { d: 'M345 497 Q430 540 535 543', duration: 6, delay: -2 },
  { d: 'M620 543 Q770 540 838 480', duration: 6, delay: -4 },
  { d: 'M491 194 A95 18 0 0 0 681 194', duration: 5, delay: -1 },
];

const desktopQuery = '(min-width: 1024px)';
const subscribeDesktop = (onChange: () => void) => {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};
const useIsDesktop = () =>
  useSyncExternalStore(subscribeDesktop, () => window.matchMedia(desktopQuery).matches);

interface DistrictPanelProps {
  district: DistrictData;
  onClose: () => void;
}

const DistrictPanel: React.FC<DistrictPanelProps> = ({ district, onClose }) => {
  const Icon = district.icon;
  return (
    <>
      <div className="flex items-start justify-between gap-4">
        <div
          style={{ backgroundColor: district.color }}
          className="w-10 h-10 rounded-xl flex items-center justify-center text-glow shrink-0"
        >
          <Icon className="w-5 h-5" />
        </div>
        <button
          onClick={onClose}
          aria-label="Close district details"
          className="w-9 h-9 -mr-1 -mt-1 rounded-lg text-plum hover:text-ink hover:bg-paper-muted flex items-center justify-center transition-colors duration-150 cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>
      </div>

      <h3 className="font-anton text-3xl text-ink leading-tight mt-4">{district.name}</h3>
      <p className="text-sm font-medium text-brand-deep mt-1.5">{district.tagline}</p>
      <p className="text-sm text-plum leading-relaxed mt-4">{district.description}</p>

      <ul className="mt-5 pt-5 border-t border-ink/10 space-y-2.5 text-sm text-plum">
        {district.perks.map((perk) => (
          <li key={perk} className="flex gap-2.5 leading-snug">
            <span className="w-1.5 h-1.5 mt-2 rounded-full bg-brand shrink-0" />
            {perk}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between gap-3">
        <span className="text-xs text-dusk flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-dusk shrink-0" strokeWidth={1.5} />
          Dakkhan Banquet Hall, Pune
        </span>
        <a
          href="#ticket-dispenser"
          onClick={onClose}
          className="h-9 px-4 inline-flex items-center rounded-lg bg-brand-deep hover:bg-brand text-glow font-medium text-sm whitespace-nowrap transition-colors duration-150"
        >
          Reserve pass
        </a>
      </div>
    </>
  );
};

export const CloudCityMap: React.FC = () => {
  const [selected, setSelected] = useState<DistrictData | null>(null);
  const isDesktop = useIsDesktop();
  const reduceMotion = useReducedMotion();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  // Pointer parallax: the city shifts a little, the clouds in front shift more.
  const pointerX = useSpring(useMotionValue(0), { stiffness: 50, damping: 18 });
  const pointerY = useSpring(useMotionValue(0), { stiffness: 50, damping: 18 });
  const cityX = useTransform(pointerX, (v) => v * -14);
  const cityY = useTransform(pointerY, (v) => v * -8);
  const cloudX = useTransform(pointerX, (v) => v * -56);
  const cloudY = useTransform(pointerY, (v) => v * -20);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const openDistrict = (district: DistrictData, trigger: HTMLElement) => {
    playSound('click');
    triggerRef.current = trigger;
    setSelected(district);
  };

  const closeDistrict = () => {
    setSelected(null);
    triggerRef.current?.focus({ preventScroll: true });
  };

  const selectedId = selected?.id;
  useEffect(() => {
    if (!selectedId) return;
    panelRef.current?.focus({ preventScroll: true });
    if (!isDesktop) {
      panelRef.current?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setSelected(null);
      triggerRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId, isDesktop, reduceMotion]);

  // Fly the camera so the chosen building sits beside the panel (or centered on phones).
  const focusX = isDesktop ? 68 : 50;
  const camera = selected
    ? { scale: ZOOM, x: `${focusX - ZOOM * selected.x}%`, y: `${50 - ZOOM * selected.y}%` }
    : { scale: 1, x: '0%', y: '0%' };
  const flight = reduceMotion
    ? { duration: 0 }
    : { duration: 0.9, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };

  return (
    <section
      id="city-interactive-map"
      onPointerMove={handlePointerMove}
      className="relative scroll-mt-16 pt-20 pb-16 sm:pb-24 bg-blueprint-grid"
    >
      {/* Full-width panoramic lavender cloud sky behind the city */}
      <div
        aria-hidden="true"
        className="city-sky absolute inset-0 sm:-right-[72px] overflow-hidden pointer-events-none"
      >
        <img
          src="/posters/cloud-city-panorama-bg.jpg"
          alt=""
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover object-[50%_58%] brightness-[1.08] contrast-[0.96] opacity-95"
        />
        {/* Soft top & bottom fade into the site's twilight plum sky */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #18102E 0%, rgba(24,16,46,0.55) 14%, rgba(24,16,46,0) 32%, rgba(24,16,46,0) 76%, rgba(24,16,46,0.6) 90%, #18102E 100%)',
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-anton text-4xl sm:text-5xl text-sky-ink tracking-[-0.01em] leading-[1.08]">
          Explore <span className="text-lilac">Cloud City</span> districts
        </h2>
        <p className="text-sm sm:text-base text-sky-muted mt-3 max-w-lg">
          Four dedicated zones inside Dakkhan Banquet Hall. Select a pin to zoom in and see what awaits
        </p>
      </div>

      <div className="relative">
        {/* Camera viewport */}
        <div
          onClick={() => selected && closeDistrict()}
          className="city-viewport relative sm:-mr-[72px] overflow-hidden select-none"
        >
          <div className="city-stage relative left-1/2 sm:left-[calc(50%-36px)] -translate-x-1/2 aspect-[1156/864]">
            <motion.div style={{ x: cityX, y: cityY }} className="absolute inset-0">
              <motion.div
                initial={false}
                animate={camera}
                transition={flight}
                style={{ transformOrigin: '0 0' }}
                className="absolute inset-0"
              >
                <img
                  src="/posters/cloud-city-map.webp"
                  alt="Illustrated map of Cloud City floating above the clouds"
                  width={2312}
                  height={1728}
                  loading="lazy"
                  draggable={false}
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 46% 52% at 50% 50%, #000 66%, rgba(0,0,0,0.65) 80%, transparent 96%)',
                    maskImage:
                      'radial-gradient(ellipse 46% 52% at 50% 50%, #000 66%, rgba(0,0,0,0.65) 80%, transparent 96%)',
                  }}
                  className="absolute inset-0 w-full h-full pointer-events-none"
                />

                <svg
                  viewBox="0 0 1156 864"
                  aria-hidden="true"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 46% 52% at 50% 50%, #000 66%, rgba(0,0,0,0.65) 80%, transparent 96%)',
                    maskImage:
                      'radial-gradient(ellipse 46% 52% at 50% 50%, #000 66%, rgba(0,0,0,0.65) 80%, transparent 96%)',
                  }}
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  {LIGHT_PATHS.map(({ d, duration, delay }) => (
                    <path
                      key={d}
                      d={d}
                      pathLength={100}
                      className="city-light"
                      style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
                    />
                  ))}
                </svg>

                {/* Dusk falls on the rest of the city while one district is open */}
                <div
                  aria-hidden="true"
                  style={{
                    opacity: selected ? 1 : 0,
                    background: selected
                      ? `radial-gradient(circle at ${selected.x}% ${selected.y + 6}%, transparent 12%, rgba(22,14,43,0.6) 34%)`
                      : undefined,
                  }}
                  className="city-dusk absolute inset-0 pointer-events-none transition-opacity duration-700"
                />

                {districts.map((district) => {
                  const Icon = district.icon;
                  const isSelected = selected?.id === district.id;
                  return (
                    <motion.div
                      key={district.id}
                      initial={false}
                      animate={{ scale: selected ? 1 / ZOOM : 1 }}
                      transition={flight}
                      style={{ left: `${district.x}%`, top: `${district.y}%`, transformOrigin: '0 0' }}
                      className="absolute w-0 h-0"
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openDistrict(district, e.currentTarget);
                        }}
                        aria-label={`Show ${district.name}`}
                        aria-expanded={isSelected}
                        className="group absolute bottom-0 left-0 -translate-x-1/2 flex flex-col items-center cursor-pointer outline-none"
                      >
                        <span
                          className={`flex items-center gap-2 h-10 px-1.5 lg:pr-4 rounded-xl border whitespace-nowrap shadow-[0_8px_20px_rgba(12,6,30,0.35)] transition-colors duration-150 group-focus-visible:outline-2 group-focus-visible:outline-lilac ${
                            isSelected
                              ? 'bg-brand-deep border-glow/80 text-glow'
                              : 'bg-glow border-ink/10 text-ink group-hover:bg-brand-deep group-hover:text-glow'
                          }`}
                        >
                          <span
                            style={{ backgroundColor: district.color }}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-glow"
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="hidden lg:inline text-sm font-medium">{district.shortName}</span>
                        </span>
                        <span className="w-0.5 h-4 lg:h-6 bg-glow" />
                        <span className="w-2.5 h-2.5 -mb-1 rounded-full bg-glow ring-2 ring-brand-deep" />
                      </button>
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>

          {/* Gentle mist clouds drifting in the lower foreground */}
          <motion.div
            aria-hidden="true"
            style={{ x: cloudX, y: cloudY }}
            className="absolute inset-0 pointer-events-none"
          >
            <img src="/clouds/cloud-3.webp" alt="" className="city-cloud w-[44%] left-[-8%] bottom-[-8%] opacity-40" />
            <img src="/clouds/cloud-2.webp" alt="" className="city-cloud city-cloud-slow w-[40%] left-[30%] bottom-[-8%] opacity-35" />
            <img src="/clouds/cloud-3.webp" alt="" className="city-cloud city-cloud-slow w-[46%] right-[-8%] bottom-[-10%] opacity-40" />
          </motion.div>
        </div>

        {/* Phone and tablet: name every district, since the pins there are icons only */}
        <div className="lg:hidden grid grid-cols-2 gap-2 px-4 sm:px-6 mt-4">
          {districts.map((district) => {
            const Icon = district.icon;
            const isSelected = selected?.id === district.id;
            return (
              <button
                key={district.id}
                onClick={(e) => openDistrict(district, e.currentTarget)}
                aria-expanded={isSelected}
                className={`h-11 px-3 rounded-xl flex items-center gap-2 text-sm font-medium cursor-pointer transition-colors duration-150 ${
                  isSelected ? 'bg-brand-deep text-glow' : 'bg-glow text-ink'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-glow' : 'text-brand-deep'}`} />
                {district.shortName}
              </button>
            );
          })}
        </div>

        <div className="lg:absolute lg:inset-0 lg:pointer-events-none max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 lg:flex lg:items-center">
          <AnimatePresence mode="wait" initial={false}>
            {selected && (
              <motion.div
                key={selected.id}
                ref={panelRef}
                tabIndex={-1}
                role="region"
                aria-label={selected.name}
                initial={{ opacity: 0, x: isDesktop && !reduceMotion ? -20 : 0 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.14 } }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: isDesktop && !reduceMotion ? 0.2 : 0 }}
                className="mt-4 lg:mt-0 w-full lg:w-[384px] lg:max-h-full overflow-y-auto pointer-events-auto rounded-2xl bg-glow border border-ink/10 p-6 shadow-[0_16px_40px_rgba(8,4,20,0.45)] outline-none"
              >
                <DistrictPanel district={selected} onClose={closeDistrict} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
