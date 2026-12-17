import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { ENGAGEMENT_TIERS, FAQS, SERVICES } from '../data/studioData';
import { SectionHeading } from '../components/SectionHeading';

export const ServicesPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="pt-28 bg-[#F6F3ED] min-h-screen">
      {/* Header */}
      <section className="pb-16 border-b border-[#191815]/10 drafting-grid-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-8">
          <SectionHeading
            index="DISCIPLINES"
            eyebrow="Services & Deliverables"
            title="Six specialized services engineered for spatial excellence."
            description="Whether commissioning a full architectural residence, optimizing an intricate floorplan, or visualizing a commercial flagship in 3D, every engagement follows strict drafting discipline."
          />
        </div>
      </section>

      {/* 6 Services Alternating Editorial Layout */}
      <section className="py-16 lg:py-24 bg-[#FCFBF8] border-b border-[#191815]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
          {SERVICES.map((service, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={service.id}
                id={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 border-b border-[#191815]/10 last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="relative aspect-[4/3] overflow-hidden border border-[#191815]/12 bg-[#EAE4D9]">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 bg-[#161513]/85 text-[#D6A542] font-mono text-[11px] tracking-[0.18em]">
                      SERVICE {service.index}
                    </span>
                  </div>
                </div>

                <div className={`lg:col-span-6 space-y-5 ${reverse ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#C4912C]">
                    <span>Discipline {service.index}</span>
                    <span>&middot;</span>
                    <span>Timeline: {service.timeline}</span>
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#191815]">
                    {service.title}
                  </h2>
                  <p className="text-base text-[#191815]/85 font-medium">{service.tagline}</p>
                  <p className="text-sm sm:text-base text-[#5D5952] leading-relaxed">
                    {service.description}
                  </p>

                  <div className="pt-2">
                    <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#5D5952] mb-3">
                      Core Deliverables
                    </div>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((del) => (
                        <li key={del} className="flex items-start gap-2.5 text-sm text-[#191815]">
                          <Check className="w-4 h-4 text-[#C4912C] shrink-0 mt-0.5" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#191815]/10">
                    <span className="text-xs text-[#5D5952]">
                      <strong className="font-medium text-[#191815]">Ideal for:</strong>{' '}
                      {service.idealFor}
                    </span>
                    <Link
                      to={`/consultation?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase text-[#191815] hover:text-[#C4912C] transition-colors"
                    >
                      Request Scope
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Engagement Models / Investment Tiers */}
      <section className="py-20 lg:py-28 bg-[#161513] text-[#F6F3ED] drafting-grid-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            index="INVESTMENT"
            eyebrow="Engagement Models"
            title="Transparent studio partnerships scaled to your ambition."
            description="Every property is unique. We structure our fees clearly around scope, drafting complexity, and level of on-site stewardship."
            theme="dark"
          />

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ENGAGEMENT_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`p-8 flex flex-col justify-between border transition-colors ${
                  tier.recommended
                    ? 'bg-[#22201D] border-[#D6A542]'
                    : 'bg-[#1B1A17] border-white/12'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#D6A542]">
                      {tier.tag}
                    </span>
                    {tier.recommended && (
                      <span className="px-2.5 py-0.5 bg-[#D6A542] text-[#161513] font-mono text-[10px] font-semibold tracking-[0.14em] uppercase">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-3xl mt-4 text-[#F6F3ED]">{tier.name}</h3>
                  <div className="font-mono text-sm text-[#EAE4D9] mt-2 pb-5 border-b border-white/10">
                    {tier.priceGuide}
                  </div>
                  <p className="text-sm text-[#B8B2A6] leading-relaxed mt-5">
                    {tier.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#D8D2C7]">
                        <Check className="w-4 h-4 text-[#D6A542] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/consultation"
                  className={`mt-8 inline-flex items-center justify-center gap-2 py-3.5 px-6 text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
                    tier.recommended
                      ? 'bg-[#D6A542] text-[#161513] hover:bg-[#F6F3ED]'
                      : 'border border-white/25 text-[#F6F3ED] hover:bg-white hover:text-[#161513]'
                  }`}
                >
                  Inquire About This Package
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 lg:py-24 bg-[#F6F3ED]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            index="FAQ"
            eyebrow="Studio Answers"
            title="Common questions before starting a project."
          />

          <div className="mt-10 divide-y divide-[#191815]/12 border-y border-[#191815]/12">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-serif text-xl sm:text-2xl text-[#191815]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#C4912C] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm sm:text-base text-[#5D5952] leading-relaxed pr-8">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
