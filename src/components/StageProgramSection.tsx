import React from 'react';
import {
  Coffee,
  Terminal,
  Award,
  Zap,
  Users,
  Clock
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const StageProgramSection: React.FC = () => {
  const headerRef = useScrollReveal();
  const timelineRef = useScrollReveal();

  const timelineEvents = [
    {
      time: '08:30 AM',
      title: 'Ingress, Smart Badging & Breakfast',
      desc: 'Check-in at Dakkhan Banquet Hall, claim physical builder swag kit, and morning South Indian breakfast & filter coffee.',
      icon: Coffee,
      tag: 'CHECK-IN',
    },
    {
      time: '09:30 AM',
      title: 'Opening Keynote: Cloud City 2027',
      desc: 'Architecting next-gen scalable systems with AWS Community Heroes, Solutions Architects, and pioneering student founders.',
      icon: Zap,
      tag: 'KEYNOTE',
    },
    {
      time: '11:30 AM',
      title: 'Production Deep-Dives & GenAI Masterclass',
      desc: 'Live architecture demonstrations, autonomous multimodal agents with Amazon Bedrock, and serverless optimization.',
      icon: Terminal,
      tag: 'MASTERCLASS',
    },
    {
      time: '01:00 PM',
      title: 'Compute Café Full Buffet Lunch',
      desc: 'Lavish multi-course banquet lunch included with every pass, hallway track discussions, and mentor roundtables.',
      icon: Users,
      tag: 'NETWORKING',
    },
    {
      time: '02:30 PM',
      title: 'Arcade Alley & Architecture Challenge',
      desc: 'Competitive architectural debugging sprint, challenge tracks with direct mentorship from Solutions Architects.',
      icon: Terminal,
      tag: 'HANDS-ON',
    },
    {
      time: '05:00 PM',
      title: 'Awards, Swag Drops & Closing Keynote',
      desc: 'Announcing challenge bounties, cloud credits, digital certificates of attendance, and community celebration.',
      icon: Award,
      tag: 'AWARDS',
    },
  ];

  return (
    <section id="stage-program" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-blueprint-grid">
      <div className="max-w-5xl mx-auto">

        {/* Section Header */}
        <div ref={headerRef} className="sr-reveal mb-8">
          <h2 className="font-anton text-3xl sm:text-5xl text-ink tracking-tight">
            SUMMIT <span className="text-brand">AGENDA</span> &amp; TIMELINE
          </h2>
          <p className="text-sm sm:text-base text-plum mt-2 max-w-xl" style={{ fontFamily: "'Inter', sans-serif" }}>
            A curated single-track masterclass program engineered with zero scheduling conflicts.
          </p>
        </div>

        {/* Timeline View with Blurred Overlay & Coming Soon Pop-up */}
        <div ref={timelineRef} className="sr-reveal relative">
          <div
            aria-hidden="true"
            className="space-y-3 blur-[6px] select-none pointer-events-none opacity-80"
          >
            {timelineEvents.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group relative p-4 sm:p-5 rounded-2xl bg-glow/80 border border-brand/20 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  {/* Left: Time & Icon */}
                  <div className="flex items-center gap-3.5 sm:w-56 shrink-0">
                    <div className="w-10 h-10 rounded-xl bg-lilac/20 border border-brand/25 text-brand flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-mono text-sm font-black text-brand tracking-tight">
                        {item.time}
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-dusk">
                        {item.tag}
                      </span>
                    </div>
                  </div>

                  {/* Middle: Title & 1-line Description */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-anton text-lg sm:text-xl text-ink tracking-tight mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-plum line-clamp-2 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Centered Coming Soon Pop-up */}
          <div className="absolute inset-0 z-10 flex items-center justify-center p-4">
            <div className="relative w-full max-w-md rounded-3xl bg-glow/95 border border-brand/30 shadow-[0_20px_50px_rgba(92,84,170,0.3)] backdrop-blur-xl p-7 sm:p-9 text-center overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-deep via-brand to-lilac" />
              <div className="w-12 h-12 rounded-2xl bg-lilac/20 border border-brand/25 text-brand flex items-center justify-center mx-auto mb-4 shadow-[0_0_16px_rgba(124,75,201,0.25)]">
                <Clock className="w-6 h-6" />
              </div>
              <span className="inline-block text-[10px] font-mono font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full bg-lilac/20 text-brand-deep border border-brand/25 mb-3">
                Summit Schedule
              </span>
              <h3 className="font-anton text-3xl sm:text-4xl text-ink tracking-tight uppercase mb-2">
                Coming <span className="text-brand">Soon</span>
              </h3>
              <p className="text-xs sm:text-sm text-plum leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                We&apos;re finalizing our lineup of speakers, workshops, and sessions. Check back soon for the full agenda.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
