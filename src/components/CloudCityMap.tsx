import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { DoorOpen, Mic2, Coffee, Gamepad2, MapPin, Clock, Users, X } from 'lucide-react';
import { playSound } from '../utils/audio';

interface DistrictData {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  icon: React.FC<{ className?: string }>;
  x: number; // where the pin touches the building, as a % of the artwork width
  y: number; // same, as a % of the artwork height
  timing: string;
  capacity: string;
  description: string;
  perks: string[];
  scheduleSnippet: string[];
  color: string;
}

const districts: DistrictData[] = [
  {
    id: 'district-keynote',
    name: 'Keynote & Main Auditorium',
    shortName: 'Grand Stage',
    tagline: 'Grand Hall • Keynotes, Architecture deep dives & Firesides',
    icon: Mic2,
    x: 50,
    y: 29.2,
    timing: '09:30 AM - 06:00 PM IST',
    capacity: '1,000 Seated Builders',
    description:
      'The central arena of Cloud City featuring inspiring keynotes from AWS Heroes, Principal Solutions Architects, and pioneering student founders.',
    perks: [
      'Keynotes from AWS Community Heroes & SA Leaders',
      'Live generative AI & serverless demonstrations',
      'Exclusive Stage-Front Swag Drops & AMA sessions',
    ],
    scheduleSnippet: [
      '09:30 AM - Opening Keynote: Architecting Next-Gen Cloud',
      '11:30 AM - Serverless Resiliency at Enterprise Scale',
      '02:30 PM - GenAI Deep Dive: Multimodal Agents with Bedrock',
    ],
    color: '#5C54AA',
  },
  {
    id: 'district-hackathon',
    name: 'Arcade Alley & Challenge Arena',
    shortName: 'Arcade Zone',
    tagline: 'Live Hackathon, Cloud Challenges & Hands-on Terminal Labs',
    icon: Gamepad2,
    x: 66.6,
    y: 41,
    timing: '11:00 AM - 05:00 PM IST',
    capacity: '350 Active Builders',
    description:
      'The competitive heart of Cloud City where teams battle in live architectural rescue sprints, debugging gauntlets, and AWS Bedrock agent hackathons.',
    perks: [
      'Bounties, trophies, and AWS cloud credit rewards',
      'High-speed 1 Gbps wired & Wi-Fi builder tables',
      'On-floor mentorship from Solutions Architects',
    ],
    scheduleSnippet: [
      '11:00 AM - Hackathon Briefing & Problem Statement Release',
      '01:30 PM - Sprint Checkpoint 1 & Mentor Review',
      '04:30 PM - Final Demos & Winner Celebrations',
    ],
    color: '#7C4BC9',
  },
  {
    id: 'district-welcome',
    name: 'Welcome Portal & Swag Dispensary',
    shortName: 'Check-In Gate',
    tagline: 'Registration, RFID Badge Ingress & Holographic Swag Vault',
    icon: DoorOpen,
    x: 50,
    y: 65,
    timing: '08:30 AM - 10:30 AM IST',
    capacity: 'Continuous Flow',
    description:
      'The gateway to Cloud City. Scan your QR pass, claim your physical builder kit (heavyweight cotton tee, holographic sticker pack, smart badge).',
    perks: [
      'Zero-wait QR code check-in & badge dispensing',
      'Heavyweight cotton Cloud City 2027 tee & stickers',
      'Direct bag-drop cloakroom & helpdesk support',
    ],
    scheduleSnippet: [
      '08:30 AM - Gates & Welcome Lounge Open',
      '09:00 AM - Morning Breakfast & Builder Networking',
      '10:30 AM - Check-in Closes for Main Keynote',
    ],
    color: '#59239C',
  },
  {
    id: 'district-cafe',
    name: 'Compute Café & Dining Concourse',
    shortName: 'Dining Hall',
    tagline: 'Multi-course Buffet Lunch, Artisanal High-Tea & Networking',
    icon: Coffee,
    x: 16,
    y: 42.6,
    timing: '08:30 AM - 05:30 PM IST',
    capacity: 'Full Summit Catering',
    description:
      'All passes include complete summit hospitality: welcome South Indian breakfast, lavish buffet lunch at Dakkhan Banquet Hall, and high-tea coffee sessions.',
    perks: [
      'Hot South Indian morning breakfast spread',
      'Lavish multi-course banquet buffet lunch',
      'All-day artisanal coffee & Masala Chai breaks',
    ],
    scheduleSnippet: [
      '08:30 AM - Morning Welcome Breakfast & Filter Coffee',
      '01:00 PM - Multi-Course Banquet Buffet Lunch',
      '04:30 PM - High-Tea & Sundown Snack Concourse',
    ],
    color: '#333363',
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
          className="w-11 h-11 rounded-full flex items-center justify-center text-glow shrink-0"
        >
          <Icon className="w-5 h-5" />
        </div>
        <button
          onClick={onClose}
          aria-label="Close district details"
          className="w-10 h-10 -mr-2 -mt-1 rounded-full text-plum hover:text-brand-deep hover:bg-lilac/20 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <h3 className="font-anton text-2xl sm:text-3xl text-ink leading-tight mt-4">{district.name}</h3>
      <p className="text-sm font-semibold text-brand-deep mt-1.5">{district.tagline}</p>
      <p className="text-sm text-plum leading-relaxed mt-4">{district.description}</p>

      <dl className="mt-5 space-y-2 text-sm">
        <div className="flex items-center gap-2.5">
          <dt>
            <Clock className="w-4 h-4 text-brand" aria-hidden="true" />
            <span className="sr-only">Hours</span>
          </dt>
          <dd className="font-semibold text-ink">{district.timing}</dd>
        </div>
        <div className="flex items-center gap-2.5">
          <dt>
            <Users className="w-4 h-4 text-brand" aria-hidden="true" />
            <span className="sr-only">Format</span>
          </dt>
          <dd className="font-semibold text-ink">{district.capacity}</dd>
        </div>
      </dl>

      <ul className="mt-5 pt-5 border-t border-brand/20 space-y-2.5 text-sm text-plum">
        {district.perks.map((perk) => (
          <li key={perk} className="flex gap-2.5 leading-snug">
            <span className="w-1.5 h-1.5 mt-1.5 rounded-full bg-brand shrink-0" />
            {perk}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center justify-between gap-3">
        <span className="text-xs text-dusk flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-brand shrink-0" />
          Dakkhan Banquet Hall, Pune
        </span>
        <a
          href="#ticket-dispenser"
          onClick={onClose}
          className="px-4 py-2.5 rounded-xl bg-brand-deep hover:bg-brand text-glow font-bold text-sm whitespace-nowrap transition-colors"
        >
          Reserve Pass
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
    : { duration: 1.1, ease: [0.3, 0, 0.15, 1] as [number, number, number, number] };

  return (
    <section
      id="city-interactive-map"
      onPointerMove={handlePointerMove}
      className="relative scroll-mt-8 pt-20 pb-12 sm:pb-16"
    >
      {/* Sky behind the city: runs edge to edge, under the social sidebar gutter too */}
      <div
        aria-hidden="true"
        className="city-sky absolute inset-y-0 left-0 right-0 sm:-right-[76px] overflow-hidden pointer-events-none"
      >
        <img src="/clouds/cloud-3.webp" alt="" className="city-cloud w-[46%] -left-[12%] top-[16%] opacity-80" />
        <img src="/clouds/cloud-2.webp" alt="" className="city-cloud city-cloud-slow w-[44%] -right-[10%] top-[12%] opacity-80" />
        <img src="/clouds/cloud-1.webp" alt="" className="city-cloud city-cloud-slow w-[42%] -left-[14%] top-[52%] opacity-70" />
        <img src="/clouds/cloud-3.webp" alt="" className="city-cloud w-[50%] -right-[16%] top-[56%] opacity-90" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-anton text-3xl sm:text-5xl text-ink tracking-tight">
          CLOUD CITY <span className="text-brand">DISTRICT</span> MAP
        </h2>
        <p className="text-sm sm:text-base text-plum mt-2 max-w-md">
          Four districts, one day. Pick a building to fly in and see what happens there.
        </p>
      </div>

      <div className="relative">
        {/* Camera viewport */}
        <div
          onClick={() => selected && closeDistrict()}
          className="city-viewport relative sm:-mr-[76px] overflow-hidden select-none"
        >
          <div className="city-stage relative left-1/2 sm:left-[calc(50%-38px)] -translate-x-1/2 aspect-[1156/864]">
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
                  alt="Illustrated map of Cloud City, a lavender city floating above the clouds"
                  width={2312}
                  height={1728}
                  loading="lazy"
                  draggable={false}
                  className="absolute inset-0 w-full h-full pointer-events-none"
                />

                <svg
                  viewBox="0 0 1156 864"
                  aria-hidden="true"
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
                      ? `radial-gradient(circle at ${selected.x}% ${selected.y + 6}%, transparent 12%, rgba(51,51,99,0.5) 34%)`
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
                          className={`flex items-center gap-2 h-10 px-1.5 lg:pr-4 rounded-full border-2 whitespace-nowrap shadow-[0_6px_18px_rgba(51,51,99,0.35)] transition-colors group-focus-visible:ring-4 group-focus-visible:ring-brand/50 ${
                            isSelected
                              ? 'bg-brand-deep border-glow text-glow'
                              : 'bg-glow border-glow text-ink group-hover:bg-brand-deep group-hover:text-glow'
                          }`}
                        >
                          <span
                            style={{ backgroundColor: district.color }}
                            className="w-7 h-7 rounded-full flex items-center justify-center text-glow"
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="hidden lg:inline text-sm font-bold">{district.shortName}</span>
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

          {/* Clouds between the viewer and the city */}
          <motion.div
            aria-hidden="true"
            style={{ x: cloudX, y: cloudY }}
            className="absolute inset-0 pointer-events-none"
          >
            <img src="/clouds/cloud-3.webp" alt="" className="city-cloud w-[44%] left-[-8%] bottom-[-7%]" />
            <img src="/clouds/cloud-2.webp" alt="" className="city-cloud city-cloud-slow w-[40%] left-[30%] bottom-[-7%]" />
            <img src="/clouds/cloud-3.webp" alt="" className="city-cloud city-cloud-slow w-[46%] right-[-8%] bottom-[-9%]" />
          </motion.div>
        </div>

        {/* Phone and tablet: name every district, since the pins there are icons only */}
        <div className="lg:hidden grid grid-cols-2 gap-2 px-4 sm:px-6 mt-2">
          {districts.map((district) => {
            const Icon = district.icon;
            const isSelected = selected?.id === district.id;
            return (
              <button
                key={district.id}
                onClick={(e) => openDistrict(district, e.currentTarget)}
                aria-expanded={isSelected}
                className={`min-h-12 px-3 rounded-full flex items-center gap-2.5 text-sm font-bold cursor-pointer ${
                  isSelected ? 'bg-brand-deep text-glow' : 'bg-glow text-ink'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-glow' : 'text-brand'}`} />
                {district.shortName}
              </button>
            );
          })}
        </div>

        <div className="lg:absolute lg:inset-0 lg:pointer-events-none max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:flex lg:items-center">
          <AnimatePresence mode="wait" initial={false}>
            {selected && (
              <motion.div
                key={selected.id}
                ref={panelRef}
                tabIndex={-1}
                role="region"
                aria-label={selected.name}
                initial={{ opacity: 0, x: isDesktop && !reduceMotion ? -32 : 0 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={{ duration: 0.4, delay: isDesktop && !reduceMotion ? 0.25 : 0 }}
                className="mt-4 lg:mt-0 w-full lg:w-[400px] lg:max-h-full overflow-y-auto pointer-events-auto rounded-3xl bg-glow border border-brand/20 p-6 shadow-[0_24px_60px_rgba(51,51,99,0.35)] outline-none"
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
