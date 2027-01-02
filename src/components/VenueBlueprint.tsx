import { useState } from 'react';
import { MapPin, Bus, Train, Plane, ArrowUpRight } from 'lucide-react';

interface TransitRoute {
  id: string;
  shortLabel: string;
  time: string;
  modes: string;
  corridor: string;
  steps: { title: string; detail: string }[];
  mapsDirectionsUrl: string;
  icon: typeof Bus;
}

const transitRoutes: TransitRoute[] = [
  {
    id: 'swargate',
    shortLabel: 'Swargate',
    time: '15–20 min',
    modes: 'PMPML bus or auto (₹80–₹120)',
    corridor: 'Satara Road → Bharati Vidyapeeth → Katraj',
    steps: [
      { title: 'Swargate ST / PMPML stand', detail: 'Board a Katraj-bound PMPML bus or auto from Satara Rd.' },
      { title: 'Satara Road corridor', detail: 'Direct stretch past Bharati Vidyapeeth toward Katraj.' },
      { title: 'Dakkhan Banquet Hall', detail: 'Short turn off the Katraj-Ambegaon corridor on arrival.' },
    ],
    mapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&origin=Swargate+Bus+Stand+Pune&destination=Dakkhan+Banquet+Hall+Katraj+Pune',
    icon: Bus,
  },
  {
    id: 'railway',
    shortLabel: 'Pune Station',
    time: '30–40 min',
    modes: 'Cab, auto, or direct PMPML',
    corridor: 'Camp → Swargate → Satara Rd / NH-48',
    steps: [
      { title: 'Pune Junction exit', detail: 'Prepaid auto, cab zone, or direct Katraj PMPML bay.' },
      { title: 'Via Swargate and Satara Rd', detail: 'Follow MG Road or Bajirao Rd onto Satara Road.' },
      { title: 'Dakkhan Banquet Hall', detail: 'Continue south past Katraj Dairy toward Ambegaon Bk.' },
    ],
    mapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&origin=Pune+Railway+Station&destination=Dakkhan+Banquet+Hall+Katraj+Pune',
    icon: Train,
  },
  {
    id: 'airport',
    shortLabel: 'Airport (PNQ)',
    time: '45–55 min',
    modes: 'Highway cab or airport taxi',
    corridor: 'Lohegaon → Katraj–Dehu Rd Bypass',
    steps: [
      { title: 'Lohegaon terminal arrivals', detail: 'Pick up an airport cab or rideshare outside the gates.' },
      { title: 'Katraj–Dehu Rd Bypass', detail: 'Follow the outer bypass route toward Katraj Chowk.' },
      { title: 'Dakkhan Banquet Hall', detail: 'Exit at Katraj–Ambegaon Bk to reach the venue.' },
    ],
    mapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&origin=Pune+International+Airport&destination=Dakkhan+Banquet+Hall+Katraj+Pune',
    icon: Plane,
  },
];

export function VenueBlueprint() {
  const [selectedRouteId, setSelectedRouteId] = useState<string>('swargate');
  const activeRoute = transitRoutes.find((r) => r.id === selectedRouteId) || transitRoutes[0];

  return (
    <section
      id="venue-blueprint"
      className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-blueprint-grid"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 max-w-xl space-y-2">
          <h2 className="font-anton text-4xl sm:text-5xl text-sky-ink tracking-[-0.01em] leading-[1.08]">
            Getting to Cloud City
          </h2>
          <p className="text-sm sm:text-base text-sky-muted">
            Transit routes to Dakkhan Banquet Hall from Pune&apos;s main hubs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Boarding-pass style directions card */}
          <div className="lg:col-span-6 rounded-2xl bg-glow border border-ink/10 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="pb-5 border-b border-dashed border-ink/20">
                <h3 className="font-anton text-3xl text-ink leading-none">
                  Dakkhan Banquet Hall
                </h3>
                <p className="text-sm text-dusk mt-2">
                  Ambegaon · Katraj corridor, Pune, Maharashtra
                </p>
              </div>

              {/* Horizontal 3-column hub selector */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                {transitRoutes.map((route) => {
                  const Icon = route.icon;
                  const isSelected = route.id === activeRoute.id;
                  return (
                    <button
                      key={route.id}
                      type="button"
                      onClick={() => setSelectedRouteId(route.id)}
                      className={`min-w-0 px-2.5 py-2.5 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer flex flex-col items-start gap-1 text-left ${
                        isSelected
                          ? 'bg-brand-deep text-glow'
                          : 'bg-paper-muted hover:bg-ink/8 text-ink'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 min-w-0 max-w-full">
                        <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                        <span className="truncate">{route.shortLabel}</span>
                      </span>
                      <span
                        className={`font-mono tabular text-[11px] pl-5 whitespace-nowrap ${
                          isSelected ? 'text-glow/85' : 'text-dusk'
                        }`}
                      >
                        {route.time}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 pb-4 border-b border-ink/10 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
                <span className="font-medium text-brand-deep">{activeRoute.corridor}</span>
                <span className="text-dusk font-mono">{activeRoute.modes}</span>
              </div>

              <ol className="mt-5 space-y-4">
                {activeRoute.steps.map((step, index) => (
                  <li key={step.title} className="flex items-start gap-3">
                    <span
                      className={`w-6 h-6 rounded-md text-xs font-mono tabular flex items-center justify-center shrink-0 mt-0.5 ${
                        index === activeRoute.steps.length - 1
                          ? 'bg-brand-deep text-glow'
                          : 'bg-paper-muted text-plum'
                      }`}
                    >
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink leading-snug">{step.title}</p>
                      <p className="text-xs sm:text-sm text-dusk mt-0.5 leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 pt-5 border-t border-dashed border-ink/20">
              <a
                href={activeRoute.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 px-5 rounded-xl bg-brand-deep hover:bg-brand text-glow font-medium text-sm transition-colors duration-150 flex items-center justify-center gap-2"
              >
                <MapPin className="w-4 h-4" strokeWidth={1.5} />
                <span>Open directions from {activeRoute.shortLabel}</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Right: Embedded Google Map */}
          <div className="lg:col-span-6 rounded-2xl bg-glow border border-ink/10 p-3 flex flex-col">
            <div className="flex-1 min-h-[360px] lg:min-h-full rounded-xl overflow-hidden border border-ink/10 bg-paper-muted">
              <iframe
                title="Dakkhan Banquet Hall Location"
                src="https://maps.google.com/maps?q=Dakkhan+Banquet+Hall+Katraj+Ambegaon+Pune&t=&z=15&ie=UTF8&iwloc=&output=embed"
                style={{ colorScheme: 'light' }}
                className="w-full h-full min-h-[360px] border-0 bg-paper-muted"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
