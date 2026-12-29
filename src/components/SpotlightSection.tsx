import React, { useState } from 'react';
import { 
  Mic2, 
  Building2, 
  Download, 
  Check, 
  ArrowRight,
  Award
} from 'lucide-react';
import { LinkedInIcon, TwitterXIcon } from './BrandIcons';

interface Speaker {
  id: string;
  name: string;
  role: string;
  company: string;
  topic: string;
  badge: string;
  avatarBg: string;
  initials: string;
}

const speakersList: Speaker[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Principal Cloud Architect',
    company: 'Cloud Community Leader',
    topic: 'Architecting Resilient Multi-Region Serverless Grids',
    badge: 'Keynote Speaker',
    avatarBg: 'from-brand-deep to-lilac',
    initials: 'SC',
  },
  {
    id: '2',
    name: 'Devon Vance',
    role: 'Senior Staff AI Engineer',
    company: 'Cognitive Cloud Labs',
    topic: 'Production GenAI Agents with Autonomous Graph Workflows',
    badge: 'AI Special',
    avatarBg: 'from-brand-deep to-lilac',
    initials: 'DV',
  },
  {
    id: '3',
    name: 'Priya Sharma',
    role: 'Head of Developer Relations',
    company: 'Serverless Global',
    topic: 'Zero-Cold-Start Strategies for High-Throughput APIs',
    badge: 'Workshop Lead',
    avatarBg: 'from-brand-deep to-lilac',
    initials: 'PS',
  },
  {
    id: '4',
    name: 'Alex Rivera',
    role: 'Security & Compliance Lead',
    company: 'CloudShield Guard',
    topic: 'Automated IAM Governance & Cloud Incident Response',
    badge: 'SecOps',
    avatarBg: 'from-brand-deep to-lilac',
    initials: 'AR',
  },
  {
    id: '5',
    name: 'Elena Rostova',
    role: 'Staff Kubernetes Engineer',
    company: 'InfraScale Systems',
    topic: 'EKS at Extreme Scale: Multi-Cluster Autoscaling',
    badge: 'DevOps Track',
    avatarBg: 'from-brand to-dusk',
    initials: 'ER',
  },
  {
    id: '6',
    name: 'Marcus Brody',
    role: 'Cloud Architect & Founder',
    company: 'Nexacore Cloud',
    topic: 'Scaling Cloud SaaS from University to Enterprise',
    badge: 'Founder Story',
    avatarBg: 'from-brand-deep to-lilac',
    initials: 'MB',
  },
];

interface SponsorTier {
  name: string;
  badgeColor: string;
  logos: { name: string; tag: string; tech: string }[];
}

const sponsorTiers: SponsorTier[] = [
  {
    name: 'Cloud Titan (Tier 1)',
    badgeColor: 'bg-lilac/20 text-brand-deep border-brand/25',
    logos: [
      { name: 'Student Builder Group PICT', tag: 'Official Ecosystem Host', tech: 'Community Host' },
      { name: 'CloudScale Titan', tag: 'Lead Enterprise Partner', tech: 'Compute & Observability' },
      { name: 'Nexus DataMesh', tag: 'Core AI Infrastructure', tech: 'Vector DB & GenAI' },
    ],
  },
  {
    name: 'Cloud Architect (Tier 2)',
    badgeColor: 'bg-lilac/20 text-brand-deep border-brand/25',
    logos: [
      { name: 'DevSecGuard', tag: 'Security Sponsor', tech: 'Zero-Trust SecOps' },
      { name: 'FlowServerless', tag: 'Developer Tooling', tech: 'CI/CD Pipelines' },
      { name: 'SynapseDB', tag: 'Database Sponsor', tech: 'Distributed Storage' },
      { name: 'PulseTelemetry', tag: 'Monitoring Partner', tech: 'Real-time Metrics' },
    ],
  },
  {
    name: 'Community & Academic Champions',
    badgeColor: 'bg-lilac/20 text-brand-deep border-brand/25',
    logos: [
      { name: 'PICT Student Chapters', tag: 'Host Chapter', tech: 'Student Hub' },
      { name: 'Cloud Builders Guild', tag: 'Developer Network', tech: 'Open Source' },
      { name: 'Pune Cloud Community', tag: 'Regional Chapter', tech: 'Community Guild' },
      { name: 'HackerNest Global', tag: 'Hackathon Partner', tech: 'Tech Hackathons' },
    ],
  },
];

export const SpotlightSection: React.FC = () => {
  const [showProspectusModal, setShowProspectusModal] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadProspectus = () => {
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
      setShowProspectusModal(false);
    }, 2500);
  };

  return (
    <section id="sponsors" className="py-24 bg-transparent relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-10 right-0 w-96 h-96 bg-lilac/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-blush/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ================= SPEAKERS SPOTLIGHT ================= */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-lilac/20 border border-brand/25 text-brand-deep text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Mic2 className="w-3.5 h-3.5 text-brand" />
            <span>Featured Speakers &amp; Mentors</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight mb-4">
            Speakers Lineup
          </h2>

          <p className="text-base sm:text-lg text-plum">
            Hear from community heroes, principal architects, and engineering leaders shaping
            the future of autonomous cloud systems.
          </p>
        </div>

        {/* Speakers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {speakersList.map((speaker) => (
            <div
              key={speaker.id}
              className="group p-6 rounded-3xl bg-glow/85 hover:bg-glow/90 border border-brand/25 shadow-md hover:shadow-[0_15px_35px_rgba(124,75,201,0.3)] hover:border-brand/60 transition-all duration-300 relative overflow-hidden"
            >
              <div className="flex items-start gap-4 mb-4">
                {/* Stylized Avatar */}
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-tr ${speaker.avatarBg} text-white font-extrabold text-xl flex items-center justify-center shadow-md shrink-0 group-hover:scale-105 transition-transform duration-300 border-2 border-brand/25`}
                >
                  {speaker.initials}
                </div>

                <div className="flex-1 min-w-0">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-lilac/20 text-brand-deep border border-brand/25 mb-1">
                    {speaker.badge}
                  </span>
                  <h3 className="text-lg font-bold text-ink group-hover:text-brand transition-colors truncate">
                    {speaker.name}
                  </h3>
                  <p className="text-xs font-semibold text-dusk truncate">{speaker.role}</p>
                  <p className="text-xs font-bold text-brand">{speaker.company}</p>
                </div>
              </div>

              {/* Talk Topic Card */}
              <div className="p-3.5 rounded-xl bg-glow border border-brand/25 mb-4 group-hover:border-brand/60 transition-colors">
                <span className="text-[10px] uppercase font-bold text-brand block mb-1">
                  Session Topic:
                </span>
                <p className="text-xs font-bold text-plum line-clamp-2">{speaker.topic}</p>
              </div>

              {/* Footer social icons */}
              <div className="flex items-center justify-between text-xs text-dusk pt-2 border-t border-brand/25">
                <span className="font-medium text-dusk">Cloud City Track</span>
                <div className="flex items-center gap-2">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg hover:bg-lilac/25 text-brand-deep hover:text-brand-deep transition-colors"
                    aria-label={`LinkedIn for ${speaker.name}`}
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg hover:bg-lilac/25 text-brand-deep hover:text-brand-deep transition-colors"
                    aria-label={`Twitter for ${speaker.name}`}
                  >
                    <TwitterXIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ================= SPONSOR SPOTLIGHT ================= */}
        <div className="pt-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-lilac/20 border border-brand/25 text-brand-deep text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
              <Building2 className="w-3.5 h-3.5 text-brand" />
              <span>Sponsor Ecosystem</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-ink tracking-tight leading-tight mb-4">
              Supported By Cloud Pioneers
            </h2>

            <p className="text-base sm:text-lg text-plum">
              Organizations empowering student developers at PICT Pune and the regional cloud community.
            </p>
          </div>

          {/* Tiered Sponsor Grid */}
          <div className="space-y-12 mb-16">
            {sponsorTiers.map((tier, tierIdx) => (
              <div key={tierIdx} className="space-y-4">
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full border ${tier.badgeColor}`}
                  >
                    {tier.name}
                  </span>
                  <div className="h-px flex-1 bg-lilac/20" />
                </div>

                <div
                  className={`grid gap-4 ${
                    tierIdx === 0
                      ? 'grid-cols-1 md:grid-cols-3'
                      : tierIdx === 1
                      ? 'grid-cols-2 md:grid-cols-4'
                      : 'grid-cols-2 sm:grid-cols-4'
                  }`}
                >
                  {tier.logos.map((logo, logoIdx) => (
                    <div
                      key={logoIdx}
                      className="group p-6 rounded-2xl bg-glow/85 border border-brand/25 shadow-md hover:shadow-[0_10px_25px_rgba(124,75,201,0.3)] hover:border-brand/60 transition-all duration-300 flex flex-col justify-between cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-mono font-bold text-brand uppercase">
                          {logo.tech}
                        </span>
                        <span className="w-2 h-2 rounded-full bg-brand group-hover:bg-lilac group-hover:shadow-[0_0_8px_#B97BF4] transition-colors" />
                      </div>

                      <div className="py-2">
                        <div className="text-lg sm:text-xl font-extrabold text-ink group-hover:text-brand transition-colors">
                          {logo.name}
                        </div>
                        <div className="text-xs font-medium text-dusk mt-1">{logo.tag}</div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-brand/25 flex items-center justify-between text-[11px] text-dusk group-hover:text-brand font-semibold">
                        <span>Partner Profile</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Become a Sponsor Callout Box in Purple & Blue */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-mist via-blush to-mist text-ink shadow-2xl border border-brand/25 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lilac/20 text-brand-deep text-xs font-bold uppercase mb-3 border border-brand/25">
                <Award className="w-3.5 h-3.5 text-brand" />
                Partnership Opportunities 2027
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-ink mb-2">
                Showcase Your Brand at Cloud City
              </h3>
              <p className="text-plum text-sm max-w-2xl leading-relaxed">
                Connect directly with passionate student builders and developers at PICT Pune, host dedicated
                demos, and champion cloud education.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                onClick={() => setShowProspectusModal(true)}
                className="px-6 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-brand-deep to-brand text-white shadow-[0_0_20px_rgba(124,75,201,0.45)] hover:scale-105 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 text-glow" />
                <span>Get Sponsor Prospectus</span>
              </button>

              <a
                href="mailto:contact@awssbgpict.org"
                className="px-6 py-3.5 rounded-xl font-bold text-sm bg-glow hover:bg-glow text-plum hover:text-brand-deep border border-brand/25 transition-colors flex items-center justify-center"
              >
                Contact Sponsorship Team
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Sponsor Prospectus Modal in Night Mode */}
      {showProspectusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-night/60 backdrop-blur-md animate-in fade-in">
          <div className="bg-glow rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-brand/25 relative text-ink">
            <button
              onClick={() => setShowProspectusModal(false)}
              className="absolute top-5 right-5 p-2 rounded-xl text-brand-deep hover:text-brand-deep hover:bg-lilac/25"
            >
              ✕
            </button>

            <div className="w-12 h-12 rounded-2xl bg-lilac/20 text-brand flex items-center justify-center mb-4 border border-brand/25">
              <Download className="w-6 h-6" />
            </div>

            <h3 className="text-2xl font-extrabold text-ink mb-2">
              Cloud City 2027 Prospectus
            </h3>
            <p className="text-sm text-plum mb-6">
              Download the official sponsorship deck containing attendee demographics, booth floor
              plans, and tier deliverables.
            </p>

            {downloadSuccess ? (
              <div className="p-4 rounded-xl bg-lilac/25 border border-brand/25 text-plum flex items-center gap-3">
                <Check className="w-5 h-5 text-brand" />
                <span className="text-sm font-bold">
                  Prospectus download started! Check your downloads folder.
                </span>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-brand-deep">Company Email</label>
                  <input
                    type="email"
                    placeholder="partner@yourcompany.com"
                    defaultValue="sponsor@partner.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-brand/25 bg-glow text-ink text-sm focus:ring-2 focus:ring-brand focus:outline-none"
                  />
                </div>
                <button
                  onClick={handleDownloadProspectus}
                  className="w-full py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-brand-deep to-brand text-white shadow-md hover:scale-[1.02] transition-transform cursor-pointer"
                >
                  Download PDF Package
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
