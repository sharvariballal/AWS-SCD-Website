import React, { useState } from 'react';
import { X, Check, QrCode, ArrowRight } from 'lucide-react';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPass?: string;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  selectedPass,
}) => {
  const [ticketType, setTicketType] = useState<string>(selectedPass || 'Regular Pass (₹350)');
  const [prevPass, setPrevPass] = useState(selectedPass);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [prn, setPrn] = useState('');
  const [gradYear, setGradYear] = useState('2027');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (selectedPass !== prevPass) {
    setPrevPass(selectedPass);
    if (selectedPass) {
      setTicketType(selectedPass);
    }
  }

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-night/75 backdrop-blur-sm">
      <div className="bg-glow rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-[0_24px_60px_rgba(8,4,20,0.55)] border border-ink/10 relative overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          onClick={handleReset}
          aria-label="Close registration modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-lg text-dusk hover:text-ink hover:bg-paper-muted flex items-center justify-center transition-colors duration-150 cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>

        {!submitted ? (
          <div>
            <p className="text-xs font-mono text-brand-deep mb-2">Student registration</p>

            <h3 className="font-anton text-3xl text-ink leading-none mb-2">
              Join Cloud City 2027
            </h3>
            <p className="text-sm text-dusk mb-6">
              Complete your student details to hold a pass for Sunday, 7 Feb 2027
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-plum mb-1.5">
                  Pass tier
                </label>
                <select
                  value={ticketType}
                  onChange={(e) => setTicketType(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-ink/15 bg-paper-muted text-ink text-sm focus:border-brand-deep focus:bg-glow focus:outline-none transition-colors duration-150"
                >
                  <option value="Regular Pass (₹350)">Regular pass — ₹350</option>
                  <option value="Group Pass (₹300)">Group pass — ₹300 per seat (3+)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-plum mb-1.5">
                  Full name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aditi Sharma"
                  className="w-full h-10 px-3 rounded-lg border border-ink/15 bg-paper-muted text-ink text-sm focus:border-brand-deep focus:bg-glow focus:outline-none transition-colors duration-150"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-plum mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aditi@college.edu"
                  className="w-full h-10 px-3 rounded-lg border border-ink/15 bg-paper-muted text-ink text-sm focus:border-brand-deep focus:bg-glow focus:outline-none transition-colors duration-150"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-plum mb-1.5">
                    College or university
                  </label>
                  <input
                    type="text"
                    required
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="PICT Pune"
                    className="w-full h-10 px-3 rounded-lg border border-ink/15 bg-paper-muted text-ink text-sm focus:border-brand-deep focus:bg-glow focus:outline-none transition-colors duration-150"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-plum mb-1.5">
                    Student ID or PRN
                  </label>
                  <input
                    type="text"
                    required
                    value={prn}
                    onChange={(e) => setPrn(e.target.value)}
                    placeholder="32178"
                    className="w-full h-10 px-3 rounded-lg border border-ink/15 bg-paper-muted text-ink text-sm font-mono tabular focus:border-brand-deep focus:bg-glow focus:outline-none transition-colors duration-150"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-plum mb-1.5">
                  Graduation year
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['2026', '2027', '2028', '2029'].map((yr) => (
                    <button
                      type="button"
                      key={yr}
                      onClick={() => setGradYear(yr)}
                      className={`h-9 text-xs font-mono tabular rounded-lg border transition-colors duration-150 cursor-pointer ${
                        gradYear === yr
                          ? 'bg-brand-deep border-brand-deep text-glow'
                          : 'bg-paper-muted border-ink/10 text-plum hover:bg-ink/8'
                      }`}
                    >
                      {yr}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-xs text-dusk leading-relaxed">
                By registering, you agree to the Cloud City Code of Conduct and student ID verification at Welcome Gate.
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 rounded-xl font-medium text-sm bg-brand-deep hover:bg-brand text-glow active:scale-[0.98] transition-[background-color,transform] duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <span>{isSubmitting ? 'Reserving seat' : 'Reserve seat'}</span>
                {!isSubmitting && <ArrowRight className="w-4 h-4" strokeWidth={1.5} />}
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-4">
            <div className="w-12 h-12 rounded-xl bg-brand-deep/10 text-brand-deep flex items-center justify-center mx-auto mb-4">
              <Check className="w-6 h-6" strokeWidth={1.5} />
            </div>

            <h3 className="font-anton text-3xl text-ink mb-1">Seat reserved</h3>
            <p className="text-sm text-dusk mb-6">
              Your slot is held for AWS Student Community Day 2027 in Pune
            </p>

            <div className="p-5 rounded-xl bg-paper-muted text-ink text-left mb-6 border border-ink/10">
              <div className="flex items-center justify-between border-b border-dashed border-ink/20 pb-3 mb-3">
                <div>
                  <span className="text-xs font-mono text-dusk block">
                    AWS SBG PICT · Cloud City 2027
                  </span>
                  <div className="text-base font-medium text-ink mt-1">
                    {fullName || 'Student builder'}
                  </div>
                  <div className="text-xs text-plum">
                    {college || 'PICT Pune'} · Class of {gradYear}
                  </div>
                </div>
                <div className="w-12 h-12 rounded-lg bg-glow border border-ink/10 flex items-center justify-center shrink-0">
                  <QrCode className="w-8 h-8 text-ink" strokeWidth={1.5} />
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-plum">
                <span>{ticketType}</span>
                <span className="text-brand-deep">Confirmed</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full h-11 rounded-xl bg-brand-deep hover:bg-brand text-glow font-medium text-sm transition-colors duration-150 cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
