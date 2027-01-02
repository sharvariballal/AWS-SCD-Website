import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  tag: string;
}

const faqs: FAQItem[] = [
  {
    tag: 'Eligibility',
    question: 'Who is invited to attend AWS Student Community Day Pune 2027?',
    answer:
      'Every curious builder, undergraduate, postgraduate, developer, or self-taught learner is welcome. Whether you are deploying your first static website or building cloud-native AI systems, Cloud City is built for all skill levels.',
  },
  {
    tag: 'Verification',
    question: 'Is a valid College Student ID mandatory?',
    answer:
      'Yes, attendees registering under student passes must bring a valid physical or digital College or University ID card during badge check-in at Welcome Gate alongside their QR pass.',
  },
  {
    tag: 'Hardware',
    question: 'Do I need to carry a laptop to the event?',
    answer:
      'We recommend bringing a laptop if you want to try live walkthroughs or interactive challenges at Cloud Arcade booths. Otherwise, notebooks and phones work great for Keynote Plaza talks.',
  },
  {
    tag: 'Dining',
    question: 'Is food included in the registration pass?',
    answer:
      'Yes. Every ticket includes a complimentary lunch break at Dining Commons so you can recharge, step away from sessions, and network comfortably with fellow students and speakers.',
  },
  {
    tag: 'Activities',
    question: 'What happens at Cloud Arcade and group check-in?',
    answer:
      'Cloud Arcade features interactive cloud demos, architecture quizzes, and quick technical challenges between main stage talks. Groups of 3 or more can book the Group pass (₹300 per seat) to save ₹50 each and check in together.',
  },
  {
    tag: 'Swag kit',
    question: 'How do check-in badges and builder swag distribution work?',
    answer:
      'Scan your digital QR pass at Welcome Gate upon arrival to pick up your event badge. Official Cloud City builder swag kits are distributed at the end of the event during closing wrap-up.',
  },
];

export function FAQStudio() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq-studio"
      className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-blueprint-grid"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 max-w-xl space-y-2">
          <h2 className="font-anton text-4xl sm:text-5xl text-sky-ink tracking-[-0.01em] leading-[1.08]">
            Frequently asked questions
          </h2>
          <p className="text-sm sm:text-base text-sky-muted">
            Quick answers on passes, arrival, lunch, and closing swag pickup
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl bg-glow border transition-colors duration-150 ${
                  isOpen ? 'border-lilac' : 'border-ink/10 hover:border-ink/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
                    <span className="self-start sm:self-center shrink-0 w-24 text-xs font-mono text-dusk">
                      {faq.tag}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-ink leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-dusk shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-brand-deep' : ''
                    }`}
                    strokeWidth={1.5}
                  />
                </button>

                <div className="faq-panel" data-open={isOpen}>
                  <div>
                    <div className="px-5 sm:px-6 pb-5 pt-4 text-sm text-plum leading-relaxed border-t border-ink/8 sm:pl-[calc(1.5rem+6rem+1rem)]">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
