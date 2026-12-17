import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Eye, Layers, ShieldCheck } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const PILLARS = [
  {
    icon: Compass,
    title: 'Proportion & Daylight First',
    body: 'Before selecting a single chair or pendant, we analyze solar angles, ceiling heights, and sightline axes so every room feels balanced even completely empty.',
  },
  {
    icon: Layers,
    title: 'Material Honesty',
    body: 'We favor tactile, enduring materials—travertine, solid rift-cut oak, mineral plaster, Belgian linen, and unlacquered brass—that gain patina with every passing year.',
  },
  {
    icon: Eye,
    title: 'Zero-Surprise Visualization',
    body: 'Our drafting heritage means clients inspect scaled elevations and calibrated 3D models side by side with physical sample boxes prior to construction.',
  },
  {
    icon: ShieldCheck,
    title: 'Stewardship Through Handover',
    body: 'Great design only succeeds in execution. We stay beside our clients and contractors through fabrication, site walks, and white-glove placement.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-28 bg-[#F6F3ED] min-h-screen">
      {/* Studio Story Hero */}
      <section className="pb-16 lg:pb-24 border-b border-[#191815]/10 drafting-grid-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                index="STUDIO"
                eyebrow="About Dream Drafter"
                title="Two disciplines in one name: imagination and architectural discipline."
              />
              <p className="text-base text-[#5D5952] leading-relaxed">
                Dream Drafter was founded on a simple observation: too many interior projects
                suffer a divide between visionary mood boards and buildable architectural reality.
                Ideas look inspiring on paper, only to compromise during construction because
                dimensions, lighting rough-ins, and millwork details were left unresolved.
              </p>
              <p className="text-base text-[#5D5952] leading-relaxed">
                Our studio bridges that gap. The &ldquo;Dream&rdquo; reflects our devotion to
                atmosphere—how morning light warms a limestone hearth or how a quiet hospitality
                lounge slows the pace of a city street. The &ldquo;Drafter&rdquo; honors the
                technical craft of scaled drawings, millwork tolerances, and disciplined spatial
                planning.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden border border-[#191815]/15 bg-[#EAE4D9]">
                <img
                  src="/images/about-studio.jpg"
                  alt="Dream Drafter architectural drafting table with stone, oak, and linen samples"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#5D5952] mt-3">
                Inside the Studio · Material Curation &amp; CAD Drafting Desk
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Design Philosophy */}
      <section className="py-20 lg:py-28 bg-[#FCFBF8] border-b border-[#191815]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            index="PHILOSOPHY"
            eyebrow="How We Think About Space"
            title="Calm, functional environments built to outlast passing trends."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="p-8 bg-[#F6F3ED] border border-[#191815]/12 space-y-4"
                >
                  <Icon className="w-6 h-6 text-[#C4912C]" strokeWidth={1.5} />
                  <h3 className="font-serif text-2xl text-[#191815]">{pillar.title}</h3>
                  <p className="text-sm sm:text-base text-[#5D5952] leading-relaxed">
                    {pillar.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Clients Choose Dream Drafter */}
      <section className="py-20 lg:py-28 bg-[#161513] text-[#F6F3ED] drafting-grid-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden border border-white/15">
              <img
                src="/images/living-detail.jpg"
                alt="Custom fluted walnut joinery and travertine architectural detail"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              index="COMMITMENT"
              eyebrow="Why Dream Drafter"
              title="Boutique studio attention with commercial-grade rigor."
              theme="dark"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {[
                {
                  title: 'Limited Annual Commissions',
                  text: 'We cap active projects each quarter so every residence and commercial build receives senior principal involvement.',
                },
                {
                  title: 'Transparent Trade Access',
                  text: 'Clients benefit from curated access to artisanal millworkers, stone fabricators, and trade-only ateliers.',
                },
                {
                  title: 'Contractor-Ready Precision',
                  text: 'Builders love our drawing sets—every tile grout joint, cove reveal, and hardware centerline is clearly documented.',
                },
                {
                  title: 'Spaces Tailored to Life',
                  text: 'Zero copy-paste signatures. Each environment reflects your architecture, climate, art, and daily rituals.',
                },
              ].map((reason) => (
                <div key={reason.title} className="border-t border-white/15 pt-4">
                  <h4 className="font-serif text-xl text-[#D6A542]">{reason.title}</h4>
                  <p className="text-sm text-[#B8B2A6] mt-1.5 leading-relaxed">{reason.text}</p>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Link
                to="/consultation"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#D6A542] text-[#161513] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#F6F3ED] transition-colors"
              >
                Start a Conversation
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
