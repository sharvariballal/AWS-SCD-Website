import { Clock, Mic, Cpu, Cloud, Utensils, Shield, Gamepad2, Gift } from 'lucide-react';

const agendaPreviewSlots = [
  {
    slot: '01 · Arrival',
    title: 'Welcome Gate check-in and attendee badging',
    zone: 'Welcome Gate',
    summary: 'Scan your digital QR ticket at entry, collect your badge, and head toward the main plaza.',
    icon: Clock,
  },
  {
    slot: '02 · Keynote',
    title: 'Opening remarks and Cloud City keynote',
    zone: 'Keynote Plaza',
    summary: 'AWS SBG PICT community welcome followed by our opening keynote on real-world distributed systems.',
    icon: Mic,
  },
  {
    slot: '03 · Session',
    title: 'Serverless architectures and event-driven workflows',
    zone: 'Keynote Plaza',
    summary: 'Low-latency applications, resilience patterns, and production cloud lessons.',
    icon: Cloud,
  },
  {
    slot: '04 · Session',
    title: 'Containers, cloud-native infrastructure, and observability',
    zone: 'Keynote Plaza',
    summary: 'Scaling workloads reliably with container orchestration, monitoring, and deployment practices.',
    icon: Cpu,
  },
  {
    slot: '05 · Break',
    title: 'Complimentary lunch break and networking',
    zone: 'Dining Commons',
    summary: 'Take a break from talks for lunch, hallway conversations, and speaker meet-and-greets.',
    icon: Utensils,
  },
  {
    slot: '06 · Arcade',
    title: 'Cloud Arcade live demos and architecture stalls',
    zone: 'Cloud Arcade',
    summary: 'Interactive AWS service sandboxes, quick cloud quizzes, and architecture discussions with mentors.',
    icon: Gamepad2,
  },
  {
    slot: '07 · Session',
    title: 'Applied generative AI and cloud security foundations',
    zone: 'Keynote Plaza',
    summary: 'Practical guardrails, secure IAM design, and student engineering workflows in the cloud.',
    icon: Shield,
  },
  {
    slot: '08 · Closing',
    title: 'Closing notes and builder swag kit distribution',
    zone: 'Welcome Gate',
    summary: 'Final takeaways, community recognitions, and official Cloud City swag kit distribution at wrap-up.',
    icon: Gift,
  },
];

export function StageProgramSection() {
  return (
    <section
      id="stage-program"
      className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-blueprint-grid"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 space-y-2">
          <h2 className="font-anton text-4xl sm:text-5xl text-sky-ink tracking-[-0.01em] leading-[1.08]">
            Summit agenda
          </h2>
          <p className="text-sm sm:text-base text-sky-muted max-w-xl">
            Full session line-up and exact slot timings are being finalized for launch
          </p>
        </div>

        {/* Blurred schedule preview rows + original yellow railway station signboard */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="flex flex-col gap-3 select-none pointer-events-none blur-[4px] opacity-60"
          >
            {agendaPreviewSlots.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="w-full rounded-xl bg-glow border border-ink/10 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 min-w-0 flex-1">
                    <span className="inline-flex items-center gap-2 text-xs font-mono text-brand-deep tabular shrink-0 sm:w-32">
                      <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                      {item.slot}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm sm:text-base font-medium text-ink truncate">
                        {item.title}
                      </h3>
                      <p className="text-xs text-dusk truncate mt-0.5">{item.summary}</p>
                    </div>
                  </div>
                  <span className="self-start sm:self-center shrink-0 px-2.5 py-1 rounded-md bg-paper-muted text-xs font-mono text-plum">
                    {item.zone}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Earlier yellow railway station style COMING SOON signboard */}
          <div className="absolute inset-0 flex items-center justify-center p-4 pointer-events-none">
            <div className="pointer-events-auto select-none flex flex-col items-center">
              <div className="relative rounded-2xl bg-[#F5B81D] p-2 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                <div className="relative rounded-xl border-[5px] border-[#1A1A1A] bg-[#F5B81D] px-9 sm:px-14 py-6 sm:py-8 text-center">
                  {/* Small corner bolt rivets */}
                  <span className="absolute top-2.5 left-2.5 w-2 h-2 rounded-full bg-[#1A1A1A]/75" aria-hidden="true" />
                  <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#1A1A1A]/75" aria-hidden="true" />
                  <span className="absolute bottom-2.5 left-2.5 w-2 h-2 rounded-full bg-[#1A1A1A]/75" aria-hidden="true" />
                  <span className="absolute bottom-2.5 right-2.5 w-2 h-2 rounded-full bg-[#1A1A1A]/75" aria-hidden="true" />

                  <div className="font-sans font-black text-4xl sm:text-6xl tracking-tight text-[#1A1A1A] uppercase leading-[0.95]">
                    COMING
                    <br />
                    SOON
                  </div>

                  <div className="mt-3 pt-2 border-t-2 border-[#1A1A1A]/25 text-xs font-mono font-bold text-[#1A1A1A] uppercase tracking-[0.18em]">
                    CLOUD CITY JN. · AGENDA
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
