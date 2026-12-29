import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  category: 'General' | 'Workshops' | 'Sponsors & Careers';
}

const faqs: FAQItem[] = [
  {
    category: 'General',
    question: 'Who can attend AWS Cloud City 2027?',
    answer:
      'Cloud City is open to everyone! Engineering and college students, developers, cloud enthusiasts, and tech professionals from PICT and across Pune and India are warmly welcomed.',
  },
  {
    category: 'General',
    question: 'Do I need to be an AWS SBG member to buy tickets?',
    answer:
      'No! Tickets are open to all attendees regardless of whether you are an SBG member. Passes range from Super Early Bird, Early Bird, General, to Group Discounts for teams of 3+.',
  },
  {
    category: 'General',
    question: 'Where and when is the event taking place?',
    answer:
      'The summit takes place on Sunday, 31st January 2027 at Dakkhan Banquet Hall, Ambegoan | Katraj | Nahre, Pune, Maharashtra.',
  },
  {
    category: 'Workshops',
    question: 'What do I need to bring for the hands-on workshops?',
    answer:
      'Bring your laptop and charger. We will have fast Wi-Fi and interactive lab environments ready for you.',
  },
  {
    category: 'Workshops',
    question: 'Will certificates and swag be provided?',
    answer:
      'Yes, all verified attendees receive official event certificates of participation and summit swag kits.',
  },
  {
    category: 'Sponsors & Careers',
    question: 'How can companies sponsor or collaborate?',
    answer:
      'Sponsors and tech partners can download our prospectus or contact our team directly at team@awssbgpict.org for booth expo and partner opportunities.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-glow relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-lilac/20 border border-brand/25 text-brand-deep text-xs font-bold uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5 text-brand" />
            <span>Got Questions?</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight mb-4">
            Frequently Asked Questions
          </h2>

          <p className="text-base text-dusk">
            Everything you need to know about tickets, venue, schedule, and participation.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-mist border-brand/60 shadow-md'
                    : 'bg-glow border-brand/25 hover:border-brand/60'
                }`}
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full py-5 px-6 flex items-center justify-between text-left gap-4 focus:outline-none cursor-pointer"
                >
                  <span className="font-bold text-base sm:text-lg text-ink">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'bg-brand text-white rotate-180 shadow-[0_0_10px_rgba(124,75,201,0.5)]'
                        : 'bg-lilac/20 text-dusk'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm text-dusk leading-relaxed border-t border-brand/25 animate-in fade-in">
                    <p>{faq.answer}</p>
                    <div className="mt-3 inline-block text-[11px] font-bold text-brand-deep uppercase tracking-wider bg-lilac/20 px-2.5 py-0.5 rounded-full border border-brand/25">
                      Tag: {faq.category}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions? */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-mist border border-brand/25 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-lilac/20 text-brand flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-ink">Have a specific question?</div>
              <div className="text-xs text-dusk">
                Join our Discord community or reach out to the PICT organizing team.
              </div>
            </div>
          </div>

          <a
            href="https://discord.gg/awscloudclub"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl font-bold text-xs bg-brand-deep hover:bg-brand text-white transition-colors"
          >
            Ask on Discord
          </a>
        </div>
      </div>
    </section>
  );
};
