import React, { useState, useEffect } from 'react';
import { ArrowRight, Map, Ticket, QrCode } from 'lucide-react';

interface InteractiveHeroStudioProps {
  onRegisterClick: (passType?: string) => void;
}

export const InteractiveHeroStudio: React.FC<InteractiveHeroStudioProps> = ({ onRegisterClick }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const target = new Date('2027-02-07T09:00:00+05:30').getTime();
    const tick = () => {
      const now = Date.now();
      const diff = target - now;
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((diff % (1000 * 60)) / 1000),
        });
      }
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero-studio"
      className="relative min-h-[calc(100svh-4rem)] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-blueprint-grid"
    >
      <div className="max-w-6xl mx-auto w-full relative z-10">
        {/* Event meta strip with active blinking green indicator */}
        <p className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-mono text-sky-dim tabular mb-6">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] animate-pulse shrink-0"
          />
          <span>Sunday, 7 Feb 2027 · Dakkhan Banquet Hall, Pune · AWS SBG PICT</span>
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: headline + actions */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="font-anton text-5xl sm:text-6xl lg:text-7xl text-sky-ink leading-[1.03] tracking-[-0.02em]">
              Step into <span className="text-lilac">Cloud City</span>
              <br />
              Build real skills
            </h1>

            <p className="text-base sm:text-lg text-sky-muted leading-relaxed max-w-lg">
              Student-run cloud conference in Pune with keynotes, live architecture demos, and Cloud Arcade sessions under one roof
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onRegisterClick('Regular Pass (₹350)')}
                className="h-12 px-6 rounded-xl text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer bg-glow hover:bg-paper-muted text-ink active:scale-[0.98] transition-[background-color,transform] duration-150"
              >
                <Ticket className="w-4 h-4" strokeWidth={1.5} />
                <span>Claim pass</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>

              <a
                href="#city-interactive-map"
                className="h-12 px-6 rounded-xl text-sm font-medium inline-flex items-center justify-center gap-2 bg-surface hover:bg-white/10 text-sky-ink border border-white/12 transition-colors duration-150"
              >
                <Map className="w-4 h-4 text-sky-muted" strokeWidth={1.5} />
                <span>Explore city map</span>
              </a>
            </div>
          </div>

          {/* Right: Perforated Boarding Pass Moment */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl bg-glow border border-white/15">
              {/* Perforated notches matching page background */}
              <div className="hidden sm:block ticket-notch-top right-[144px] translate-x-1/2" aria-hidden="true" />
              <div className="hidden sm:block ticket-notch-bottom right-[144px] translate-x-1/2" aria-hidden="true" />

              <div className="flex flex-col sm:flex-row">
                {/* Main pass body */}
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between gap-4 pb-5 mb-5 border-b border-ink/10">
                    <div>
                      <p className="text-xs font-mono text-dusk">Regular pass</p>
                      <h2 className="font-anton text-3xl text-ink leading-none mt-1.5">
                        Cloud City 2027
                      </h2>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-2xl font-medium text-ink font-mono tabular">₹350</span>
                      <span className="block text-xs text-dusk">per seat</span>
                    </div>
                  </div>

                  {/* Countdown grid */}
                  <div className="mb-6 p-4 rounded-xl bg-paper-muted border border-ink/8">
                    <div className="flex items-center justify-between text-xs text-dusk mb-3">
                      <span>Doors open in</span>
                      <span className="font-mono">ap-south-1</span>
                    </div>
                    <div className="grid grid-cols-4 gap-2 text-center">
                      {[
                        { val: timeLeft.days, unit: 'Days' },
                        { val: timeLeft.hours, unit: 'Hrs' },
                        { val: timeLeft.minutes, unit: 'Min' },
                        { val: timeLeft.seconds, unit: 'Sec' },
                      ].map((item) => (
                        <div
                          key={item.unit}
                          className="py-2.5 px-1 rounded-lg bg-glow border border-ink/8"
                        >
                          <div className="text-xl font-medium text-ink font-mono tabular leading-none">
                            {String(item.val).padStart(2, '0')}
                          </div>
                          <div className="text-xs text-dusk mt-1.5">{item.unit}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRegisterClick('Regular Pass (₹350)')}
                    className="w-full h-11 rounded-xl bg-brand-deep hover:bg-brand text-glow font-medium text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer"
                  >
                    <span>Book seat</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>

                {/* Perforated tear-off stub */}
                <div className="sm:w-[144px] shrink-0 border-t sm:border-t-0 sm:border-l border-dashed border-ink/20 bg-paper-muted rounded-b-2xl sm:rounded-bl-none sm:rounded-r-2xl p-5 flex sm:flex-col items-center justify-between gap-4">
                  <div className="flex sm:flex-col items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-brand-deep text-glow flex items-center justify-center text-xs font-mono tabular">
                      01
                    </span>
                    <span className="text-xs font-mono text-dusk">Admit one</span>
                  </div>

                  <div className="hidden sm:flex flex-col items-center p-2.5 rounded-lg bg-glow border border-ink/10">
                    <QrCode className="w-12 h-12 text-ink" strokeWidth={1.5} />
                    <span className="mt-1.5 text-xs font-mono text-dusk tabular">SCD-27</span>
                  </div>

                  <span className="text-xs font-mono text-brand-deep">7 Feb 2027</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
