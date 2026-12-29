import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  Check, 
  ExternalLink, 
  Ticket, 
  ShieldCheck 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({ isOpen, onClose }) => {
  const [ticketType, setTicketType] = useState<string>('super_early');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#59239C', '#7C4BC9', '#B97BF4', '#F8CCE6', '#FEF3FE'],
      });
    } catch {
      // ignore
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      window.open('https://registration-link.com', '_blank', 'noopener,noreferrer');
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-night/60 backdrop-blur-md animate-in fade-in">
      <div className="bg-glow rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-brand/25 relative overflow-hidden">
        {/* Decorative Top Accent */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-brand-deep via-brand to-lilac" />

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close registration modal"
          className="absolute top-5 right-5 p-2 rounded-xl text-dusk hover:text-plum hover:bg-lilac/40 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-2xl bg-lilac/20 text-brand flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-ink mb-2">You&apos;re All Set!</h3>
            <p className="text-sm text-dusk mb-6 leading-relaxed">
              We&apos;ve initiated your registration pass for Cloud City 2027. The official registration
              portal has opened in a new tab to complete your payment and credentials.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="https://registration-link.com"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-brand-deep to-brand text-white shadow-md flex items-center justify-center gap-2"
              >
                <span>Continue on Portal</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl font-bold text-sm bg-lilac/20 text-plum hover:bg-lilac/40 transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lilac/20 text-brand-deep text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-brand" />
              Cloud City 2027 • 31st Jan
            </div>

            <h3 className="text-2xl font-black text-ink tracking-tight mb-2">
              Book Your Summit Pass
            </h3>
            <p className="text-xs text-dusk mb-6">
              Dakkhan Banquet Hall | Ambegoan | Katraj | Nahre, Pune
            </p>

            {/* 4 pass options in INR */}
            <div className="grid grid-cols-2 gap-2 mb-6">
              {[
                { id: 'super_early', label: 'Super Early Bird', price: '₹199' },
                { id: 'early', label: 'Early Bird', price: '₹299' },
                { id: 'general', label: 'General Pass', price: '₹399' },
                { id: 'group', label: 'Group Discount', price: '₹249' },
              ].map((p) => {
                const active = ticketType === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setTicketType(p.id)}
                    className={`p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer flex items-center justify-between ${
                      active
                        ? 'border-brand/60 bg-lilac/20 shadow-xs'
                        : 'border-brand/25 hover:border-brand/60'
                    }`}
                  >
                    <div>
                      <div className={`text-xs font-bold ${active ? 'text-ink' : 'text-plum'}`}>
                        {p.label}
                      </div>
                      <div className="text-[11px] font-extrabold text-brand">{p.price}</div>
                    </div>
                    <Ticket className={`w-4 h-4 ${active ? 'text-brand' : 'text-dusk'}`} />
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-plum block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-brand/25 text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-plum block mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@gmail.com or name@pict.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-brand/25 text-sm focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-black text-sm bg-gradient-to-r from-brand-deep to-brand text-white shadow-[0_0_20px_rgba(124,75,201,0.4)] hover:shadow-[0_0_28px_rgba(124,75,201,0.6)] hover:scale-[1.02] active:scale-98 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Securing Pass...</span>
                  ) : (
                    <>
                      <span>Proceed to Ticket Booking</span>
                      <ExternalLink className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-dusk pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-brand" />
                <span>Redirects to https://registration-link.com in new tab</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
