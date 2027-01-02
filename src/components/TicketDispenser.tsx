import { useState } from 'react';
import { Check, Users, ArrowRight, Utensils, Gift, Ticket } from 'lucide-react';

interface TicketDispenserProps {
  onRegisterClick: (passName: string) => void;
}

interface PassTier {
  id: string;
  name: string;
  label: string;
  price: string;
  priceUnit: string;
  savingsText?: string;
  description: string;
  perks: string[];
  featured: boolean;
  cta: string;
  passTypeVal: string;
}

const passTiers: PassTier[] = [
  {
    id: 'regular',
    name: 'Regular pass',
    label: 'Individual seat',
    price: '₹350',
    priceUnit: 'per seat',
    description:
      'Access to all main stage keynotes, technical sessions, Cloud Arcade booths, and community networking.',
    perks: [
      'Full main stage and keynotes access',
      'Complimentary lunch break',
      'Official swag kit at closing',
      'AWS digital badge and attendance certificate',
    ],
    featured: false,
    cta: 'Book regular pass',
    passTypeVal: 'Regular Pass (₹350)',
  },
  {
    id: 'group',
    name: 'Group pass',
    label: 'Teams of 3 or more',
    price: '₹300',
    priceUnit: 'per seat (3+)',
    savingsText: 'Save ₹50 per seat',
    description:
      'Register with classmates, lab mates, or your college cloud club squad with a minimum of 3 builders.',
    perks: [
      'Full main stage and keynotes access',
      'Complimentary lunch break',
      'Official swag kit at closing',
      'Coordinated team check-in and seating',
    ],
    featured: true,
    cta: 'Book group pass',
    passTypeVal: 'Group Pass (₹300)',
  },
];

const includedBenefits = [
  {
    icon: Ticket,
    title: 'Full summit access',
    desc: 'All keynotes, technical talks, and Cloud Arcade demos',
  },
  {
    icon: Utensils,
    title: 'Complimentary lunch',
    desc: 'Lunch break with fellow builders between sessions',
  },
  {
    icon: Gift,
    title: 'Closing swag kit',
    desc: 'Badge at entry plus your builder kit at wrap-up',
  },
];

export function TicketDispenser({ onRegisterClick }: TicketDispenserProps) {
  const [groupHint, setGroupHint] = useState(false);

  const handleBookClick = (tier: PassTier) => {
    setGroupHint(tier.id === 'group');
    onRegisterClick(tier.passTypeVal);
  };

  return (
    <section
      id="ticket-dispenser"
      className="relative py-16 md:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-blueprint-grid"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 max-w-xl space-y-2">
          <h2 className="font-anton text-4xl sm:text-5xl text-sky-ink tracking-[-0.01em] leading-[1.08]">
            Claim your boarding pass
          </h2>
          <p className="text-sm sm:text-base text-sky-muted">
            Pick an individual seat or book 3+ seats to save ₹50 each
          </p>
        </div>

        {/* Two equal-height boarding pass cards inside the single twilight violet ramp */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {passTiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative flex flex-col justify-between rounded-2xl bg-glow text-ink p-6 sm:p-8 border-2 ${
                tier.featured ? 'border-lilac' : 'border-transparent'
              }`}
            >
              <div>
                <div className="min-h-6 flex items-center justify-between gap-2 mb-5">
                  <span className="text-xs font-mono text-dusk">{tier.label}</span>
                  {tier.savingsText ? (
                    <span className="px-2.5 py-0.5 rounded-md bg-brand-deep/10 text-brand-deep text-xs font-mono tabular">
                      {tier.savingsText}
                    </span>
                  ) : null}
                </div>

                <div className="flex items-baseline justify-between gap-4 pb-5 mb-5 border-b border-dashed border-ink/20">
                  <h3 className="font-anton text-3xl text-ink leading-none">{tier.name}</h3>
                  <div className="text-right shrink-0">
                    <span className="text-3xl font-medium text-ink font-mono tabular">
                      {tier.price}
                    </span>
                    <span className="block text-xs text-dusk mt-1">{tier.priceUnit}</span>
                  </div>
                </div>

                <p className="text-sm text-plum leading-relaxed mb-6">{tier.description}</p>

                <ul className="space-y-3 mb-8">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5 text-sm text-plum">
                      <Check
                        className="w-4 h-4 text-brand-deep shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleBookClick(tier)}
                className="mt-auto w-full h-11 px-5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer bg-brand-deep hover:bg-brand text-glow"
              >
                <span>{tier.cta}</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          ))}
        </div>

        {groupHint && (
          <div className="mt-4 px-4 py-3 rounded-xl bg-surface border border-white/12 text-sm text-sky-ink flex items-center gap-2.5">
            <Users className="w-4 h-4 text-lilac shrink-0" strokeWidth={1.5} />
            <span>Select 3 or more Group passes at checkout to apply the ₹300 per seat rate</span>
          </div>
        )}

        {/* Included benefits strip */}
        <div className="mt-6 rounded-2xl bg-surface border border-white/10 p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {includedBenefits.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-start gap-3 ${idx > 0 ? 'pt-5 md:pt-0 md:pl-6' : ''}`}
                >
                  <Icon
                    className="w-4 h-4 text-lilac shrink-0 mt-1"
                    strokeWidth={1.5}
                  />
                  <div>
                    <h4 className="text-sm font-medium text-sky-ink">{item.title}</h4>
                    <p className="text-xs text-sky-muted leading-relaxed mt-1">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
