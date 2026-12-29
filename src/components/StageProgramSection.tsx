import React from 'react';
import {
  Coffee,
  Terminal,
  Award,
  Zap,
  Users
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
          <h2 className="font-anton text-3xl sm:text-5xl text-white tracking-tight">
            SUMMIT <span className="text-cyan-400">AGENDA</span> &amp; TIMELINE
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-xl" style={{ fontFamily: "'Inter', sans-serif" }}>
            A curated single-track masterclass program engineered with zero scheduling conflicts.
          </p>
        </div>

        {/* Timeline View */}
        <div ref={timelineRef} className="sr-reveal space-y-3">
          {timelineEvents.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative p-4 sm:p-5 rounded-2xl bg-[#0D1B2A]/80 hover:bg-[#0D1B2A] border border-white/10 hover:border-cyan-400/40 transition-all duration-300 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                {/* Left: Time & Icon */}
                <div className="flex items-center gap-3.5 sm:w-56 shrink-0">
                  <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:shadow-[0_0_12px_rgba(34,211,238,0.3)] transition-all">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono text-sm font-black text-cyan-400 tracking-tight">
                      {item.time}
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                      {item.tag}
                    </span>
                  </div>
                </div>

                {/* Middle: Title & 1-line Description */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-anton text-lg sm:text-xl text-white tracking-tight mb-1 group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed" style={{ fontFamily: "'Inter', sans-serif" }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
