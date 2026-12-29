import React from 'react';
import { 
  Navigation, 
  Bus, 
  Train, 
  Plane
} from 'lucide-react';
import { playSound } from '../utils/audio';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const VenueBlueprint: React.FC = () => {
  const headerRef = useScrollReveal();
  const venueRef = useScrollReveal();

  const transitOptions = [
    { title: 'Swargate Bus Station', time: '~15-20 Mins', icon: Bus },
    { title: 'Pune Railway Station', time: '~30-40 Mins', icon: Train },
    { title: 'Pune Airport (PNQ)', time: '~45-55 Mins', icon: Plane },
  ];

  return (
    <section id="venue-blueprint" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-blueprint-grid">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div ref={headerRef} className="sr-reveal text-center max-w-2xl mx-auto mb-8">
          <h2 className="font-anton text-3xl sm:text-5xl text-ink tracking-tight">
            VENUE &amp; <span className="text-brand">ACCESSIBILITY</span>
          </h2>

          <p className="text-sm sm:text-base text-plum mt-2" style={{ fontFamily: "'Inter', sans-serif" }}>
            Located on the southern bypass highway with rapid access across Pune transit corridors.
          </p>
        </div>

        {/* Unified Venue & Map Grid */}
        <div ref={venueRef} className="sr-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: Venue Details (6 cols) */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-glow/90 border border-brand/20 shadow-[0_12px_35px_rgba(92,84,170,0.25)] backdrop-blur-xl flex flex-col justify-between">
            <div>
              <h3 className="font-anton text-2xl sm:text-3xl text-ink">
                Dakkhan Banquet Hall
              </h3>
              <p className="text-xs sm:text-sm text-plum mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
                Ambegaon | Katraj Corridor, Pune, Maharashtra
              </p>

              {/* Transit Benchmarks */}
              <div className="space-y-2.5 pt-5 mt-5 border-t border-brand/20">
                {transitOptions.map((opt, idx) => {
                  const Icon = opt.icon;
                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 rounded-xl bg-lilac/10 border border-brand/20"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-brand shrink-0" />
                        <span className="text-xs font-semibold text-ink" style={{ fontFamily: "'Inter', sans-serif" }}>
                          {opt.title}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-brand-deep bg-lilac/20 px-2 py-0.5 rounded border border-brand/25">
                        {opt.time}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Directions Button */}
            <div className="pt-6 mt-6 border-t border-brand/20">
              <a
                href="https://maps.google.com/?q=Dakkhan+Banquet+Hall+Katraj+Pune"
                target="_blank"
                rel="noreferrer"
                onClick={() => playSound('click')}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-deep to-brand hover:from-brand hover:to-brand text-glow font-mono text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(124,75,201,0.35)] cursor-pointer transition-transform hover:scale-[1.01]"
              >
                <Navigation className="w-4 h-4" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          {/* Right Column: Google Maps Embed (6 cols) */}
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-brand/20 shadow-[0_12px_35px_rgba(92,84,170,0.25)] bg-glow/90 min-h-[340px]">
            <iframe
              title="Dakkhan Banquet Hall Location"
              src="https://maps.google.com/maps?q=Dakkhan+Banquet+Hall+Katraj+Ambegaon+Pune&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale-[0.2] contrast-[1.05]"
            />
          </div>

        </div>

      </div>
    </section>
  );
};
