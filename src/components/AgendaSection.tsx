import React from 'react';
import { 
  Lock, 
  Calendar, 
  Clock, 
  Sparkles, 
  MapPin, 
  Coffee, 
  Cpu, 
  Terminal 
} from 'lucide-react';

interface ScheduleSlot {
  time: string;
  title: string;
  track: string;
  room: string;
  speaker: string;
  type: 'keynote' | 'workshop' | 'panel' | 'networking';
}

const teaserSchedule: ScheduleSlot[] = [
  {
    time: '09:00 AM - 10:00 AM',
    title: 'Grand Keynote: Welcome to Cloud City — Building Resilient Digital Cities',
    track: 'Main Stage',
    room: 'Auditorium 1',
    speaker: 'Cloud Architecture Hero & Community Leader',
    type: 'keynote',
  },
  {
    time: '10:15 AM - 11:30 AM',
    title: 'Deploying Autonomous AI Agents on Modern Serverless Grids',
    track: 'GenAI & Machine Learning',
    room: 'Lab A',
    speaker: 'Principal AI Specialist',
    type: 'workshop',
  },
  {
    time: '11:45 AM - 12:45 PM',
    title: 'Multi-Region High Availability & Zero-Trust Architecture',
    track: 'Cloud Infrastructure',
    room: 'Hall 2',
    speaker: 'Senior Solutions Architect',
    type: 'workshop',
  },
  {
    time: '12:45 PM - 02:00 PM',
    title: 'Cloud Cafe Networking & Sponsor Career Fair Lunch',
    track: 'Networking',
    room: 'Central Atrium',
    speaker: 'Community & Recruiters',
    type: 'networking',
  },
  {
    time: '02:00 PM - 03:30 PM',
    title: 'Panel Discussion: From Student Builder to Cloud Staff Engineer',
    track: 'Career & Industry',
    room: 'Auditorium 1',
    speaker: 'Industry Leaders & Startup CTOs',
    type: 'panel',
  },
  {
    time: '03:45 PM - 05:30 PM',
    title: 'Cloud City Live Hackathon Finale & Trophy Ceremony',
    track: 'Competition',
    room: 'Innovation Stage',
    speaker: 'Judges & Hackathon Teams',
    type: 'workshop',
  },
];

export const AgendaSection: React.FC = () => {
  return (
    <section id="agenda" className="py-24 bg-transparent relative overflow-hidden">
      {/* Decorative background blurs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-brand-deep/10 via-brand/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-lilac/20 border border-brand/25 text-brand-deep text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Calendar className="w-3.5 h-3.5 text-brand" />
            <span>Summit Roadmap</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight mb-4">
            Event Schedule &amp; Tracks
          </h2>

          <p className="text-base sm:text-lg text-plum">
            A power-packed schedule of hands-on workshops, keynotes, and technical sessions at PICT.
          </p>
        </div>

        {/* Schedule Wrapper with Teaser Frosted Glass Effect */}
        <div className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden border border-brand/25 shadow-2xl bg-glow/80 backdrop-blur-xl min-h-[460px]">
          {/* Blurred Background Schedule */}
          <div className="p-6 sm:p-10 blur-[9px] opacity-40 pointer-events-none select-none">
            <div className="flex items-center gap-3 mb-8 border-b border-brand/25 pb-4">
              <span className="px-5 py-2 rounded-xl bg-brand-deep text-white text-xs font-bold border border-brand/25">
                Day 1 • Architecture &amp; Keynotes
              </span>
            </div>

            <div className="space-y-4">
              {teaserSchedule.map((slot, index) => (
                <div
                  key={index}
                  className="p-5 rounded-2xl bg-glow/80 border border-brand/25 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-lilac/20 text-brand-deep flex items-center justify-center shrink-0 border border-brand/25">
                      {slot.type === 'keynote' && <Sparkles className="w-5 h-5 text-brand" />}
                      {slot.type === 'workshop' && <Terminal className="w-5 h-5 text-brand-deep" />}
                      {slot.type === 'panel' && <Cpu className="w-5 h-5 text-brand" />}
                      {slot.type === 'networking' && <Coffee className="w-5 h-5 text-brand-deep" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono font-bold text-brand flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {slot.time}
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-lilac/25 text-plum border border-brand/25">
                          {slot.track}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-ink">{slot.title}</h4>
                      <div className="flex items-center gap-3 text-xs text-dusk mt-1">
                        <span>🎙️ {slot.speaker}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-brand" /> {slot.room}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Frosted Glass Overlay with Centered Modal Badge */}
          <div className="absolute inset-0 z-20 flex items-center justify-center p-6 bg-glow/60 backdrop-blur-[10px]">
            <div className="pulse-badge max-w-md w-full p-8 sm:p-10 rounded-3xl bg-glow/95 backdrop-blur-2xl border-2 border-brand/60 shadow-[0_20px_60px_rgba(124,75,201,0.35)] text-center relative overflow-hidden">
              {/* Decorative top bar */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-deep via-brand to-lilac" />

              {/* Animated Lock Icon */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-deep to-brand text-glow flex items-center justify-center mx-auto mb-5 shadow-lg border border-brand/25">
                <Lock className="w-8 h-8 animate-pulse text-glow" />
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lilac/20 text-brand-deep border border-brand/25 text-xs font-black tracking-wider uppercase mb-3">
                <Sparkles className="w-3.5 h-3.5 text-brand" />
                Summit Roadmap
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mb-3">
                🔒 Agenda Coming Soon — Stay Tuned!
              </h3>

              <p className="text-sm text-plum leading-relaxed font-medium">
                The speaker schedule, breakout session tracks, and hands-on lab timings will be announced shortly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
