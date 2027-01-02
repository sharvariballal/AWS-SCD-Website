import React from 'react';
import { X, ShieldCheck, Mail } from 'lucide-react';

interface CodeOfConductModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CodeOfConductModal: React.FC<CodeOfConductModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-night/75 backdrop-blur-sm">
      <div className="bg-glow rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-[0_24px_60px_rgba(8,4,20,0.55)] border border-ink/10 relative max-h-[85vh] overflow-y-auto">
        <button
          onClick={onClose}
          aria-label="Close Code of Conduct"
          className="absolute top-5 right-5 w-9 h-9 rounded-lg text-dusk hover:text-ink hover:bg-paper-muted flex items-center justify-center transition-colors duration-150 cursor-pointer"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-brand-deep/10 text-brand-deep flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" strokeWidth={1.5} />
          </div>
          <div>
            <h3 className="font-anton text-2xl text-ink leading-none">
              Community code of conduct
            </h3>
            <span className="text-xs font-mono text-dusk block mt-1">
              AWS Student Community Day 2027 · PICT Pune
            </span>
          </div>
        </div>

        <div className="space-y-4 text-sm text-plum leading-relaxed">
          <p>
            AWS Student Builder Group PICT is dedicated to providing a respectful, harassment-free, and inclusive conference experience for everyone, regardless of gender, sexual orientation, disability, physical appearance, body size, race, ethnicity, or religion.
          </p>

          <div className="p-4 rounded-xl bg-paper-muted border border-ink/10">
            <h4 className="font-medium text-ink mb-2 text-sm">Core builder values</h4>
            <ul className="space-y-1.5 text-sm text-plum">
              <li>Be welcoming to beginners and cloud learners of all backgrounds.</li>
              <li>Value differing viewpoints and constructive technical discussions.</li>
              <li>Share knowledge generously during sessions and Cloud Arcade demos.</li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-ink text-sm mb-1">Unacceptable behavior</h4>
            <p className="text-sm text-dusk">
              Harassment in any form, including offensive comments, intimidation, stalking, unauthorized photography or recording, sustained disruption of talks, inappropriate physical contact, or unwelcome sexual attention will not be tolerated. Participants asked to stop any harassing behavior are expected to comply immediately.
            </p>
          </div>

          <div>
            <h4 className="font-medium text-ink text-sm mb-1">Reporting and enforcement</h4>
            <p className="text-sm text-dusk">
              If you are being harassed, notice that someone else is being harassed, or have any other concerns, please contact an organizer immediately. Event staff wear AWS SBG Core Team badges and lanyards.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-paper-muted border border-ink/10 text-xs font-mono text-plum flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-brand-deep shrink-0" strokeWidth={1.5} />
            <span>Direct report: conduct@awssbgpict.in</span>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-ink/10 flex justify-end">
          <button
            onClick={onClose}
            className="h-10 px-5 rounded-xl bg-brand-deep hover:bg-brand text-glow font-medium text-sm transition-colors duration-150 cursor-pointer"
          >
            I understand and agree
          </button>
        </div>
      </div>
    </div>
  );
};
