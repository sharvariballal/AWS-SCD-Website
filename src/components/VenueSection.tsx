import React from 'react';
import { MapPin, Navigation, Calendar, Clock, Sparkles } from 'lucide-react';

export const VenueSection: React.FC = () => {
  return (
    <section id="venue" className="py-24 bg-glow relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-lilac/20 border border-brand/25 text-brand-deep text-xs font-bold uppercase tracking-wider mb-4">
            <MapPin className="w-3.5 h-3.5 text-brand" />
            <span>Summit Location</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight mb-4">
            Venue &amp; Accessibility
          </h2>

          <p className="text-base text-dusk">
            Join us in person on 31st January 2027 in Pune, Maharashtra.
          </p>
        </div>

        <div className="rounded-3xl bg-mist border border-brand/25 shadow-md p-8 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-deep via-brand to-lilac" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-lilac/20 text-brand-deep text-xs font-bold uppercase mb-3">
                Official Summit Hall
              </div>

              <h3 className="text-2xl font-black text-ink mb-2">
                Dakkhan Banquet Hall
              </h3>
              <p className="text-base font-semibold text-plum mb-6 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand shrink-0" />
                <span>Ambegoan | Katraj | Nahre, Pune, Maharashtra</span>
              </p>

              <div className="space-y-3 mb-6 text-sm text-dusk">
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-brand" />
                  <span>Sunday, 31st January 2027</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-brand" />
                  <span>09:00 AM – 06:00 PM IST</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-brand" />
                  <span>Air-Conditioned Hall &amp; Parking Available</span>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Dakkhan+Banquet+Hall+Katraj+Pune"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-deep text-white hover:bg-brand font-bold text-sm transition-colors shadow-sm"
              >
                <Navigation className="w-4 h-4 text-glow" />
                <span>Open in Google Maps</span>
              </a>
            </div>

            {/* Visual map preview card */}
            <div className="h-64 rounded-2xl bg-gradient-to-tr from-sky to-blush p-6 flex flex-col justify-between border border-brand/25 relative overflow-hidden shadow-inner">
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#7C4BC9_1px,transparent_1px)] [background-size:16px_16px]" />
              
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-brand-deep uppercase tracking-wider">
                  📍 PUNE METRO ZONE
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-lilac animate-ping" />
              </div>

              <div className="relative z-10 my-auto text-center">
                <div className="w-12 h-12 rounded-2xl bg-lilac/20 text-brand flex items-center justify-center mx-auto mb-2 border border-brand/60 shadow-[0_0_15px_rgba(124,75,201,0.3)]">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="text-ink font-extrabold text-base">Dakkhan Banquet Hall</div>
                <div className="text-xs text-plum mt-0.5">Ambegoan • Katraj • Nahre</div>
              </div>

              <div className="relative z-10 text-[11px] text-dusk text-center font-mono">
                Easy connectivity from Katraj Bus Depot &amp; NH-4 Highway
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
