import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Layers,
  Quote,
  Ruler,
  Sparkles,
} from 'lucide-react';
import {
  DIFFERENTIATORS,
  PROCESS_PHASES,
  PROJECTS,
  SERVICES,
  TESTIMONIALS,
} from '../data/studioData';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
};

export const HomePage: React.FC = () => {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activePhaseIdx, setActivePhaseIdx] = useState(0);
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const activeService = SERVICES[activeServiceIdx];
  const activePhase = PROCESS_PHASES[activePhaseIdx];
  const activeTestimonial = TESTIMONIALS[activeTestimonialIdx];

  return (
    <div className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] lg:min-h-screen flex items-end bg-[#161513] text-[#F6F3ED] pt-28 pb-16 sm:pb-24">
        <div className="absolute inset-0 overflow-hidden">
          <motion.img
            initial={{ scale: 1.07 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            src="/images/hero-living.jpg"
            alt="Dream Drafter sunlit architectural living room with travertine hearth"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161513] via-[#161513]/45 to-[#161513]/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#161513]/75 via-[#161513]/25 to-transparent" />
        </div>

        {/* Subtle drafting corner markers */}
        <div className="hidden lg:block absolute top-28 right-12 font-mono text-[10px] tracking-[0.24em] uppercase text-[#F6F3ED]/60 text-right">
          <div>37.7749° N · 122.4194° W</div>
          <div className="mt-1 text-[#D6A542]">Residential &amp; Commercial</div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-3 px-3.5 py-1.5 border border-white/20 bg-[#161513]/50 backdrop-blur-sm mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D6A542]" />
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#EAE4D9]">
                Architectural Interior Design Studio
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.04] tracking-[-0.015em] text-[#F6F3ED]">
              Spaces drafted with precision,{' '}
              <span className="italic text-[#D6A542]">lived in with ease.</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#D8D2C7] leading-relaxed max-w-xl">
              Dream Drafter transforms private residences and landmark commercial interiors into
              calm, tactile environments where architectural rigor meets quiet sophistication.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/consultation"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#D6A542] text-[#161513] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#F6F3ED] transition-colors duration-300"
              >
                Book a Consultation
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-white/30 bg-[#161513]/40 backdrop-blur-sm text-[#F6F3ED] text-xs font-medium tracking-[0.16em] uppercase hover:bg-white/10 transition-colors duration-300"
              >
                Explore Selected Works
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. STUDIO INTRODUCTION & METRICS */}
      <section className="py-20 lg:py-28 bg-[#F6F3ED] drafting-grid-bg border-b border-[#191815]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div {...fadeUp} className="lg:col-span-6 space-y-6">
              <SectionHeading
                index="01"
                eyebrow="Studio Philosophy"
                title="Where visionary storytelling meets technical drafting."
              />
              <p className="text-[#5D5952] text-base sm:text-[1.06rem] leading-relaxed">
                Most spaces fail long before furniture arrives—because circulation, natural light,
                and proportion were never properly drafted. At Dream Drafter, every residential
                sanctuary and commercial environment begins on the architectural plan.
              </p>
              <p className="text-[#5D5952] text-base leading-relaxed">
                By uniting scaled CAD spatial planning, photorealistic 3D visualization, and
                honest material curation—Roman travertine, fumed white oak, mineral limewash, and
                living brass—we deliver interiors that feel effortless on day one and timeless
                decades later.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#191815] hover:text-[#C4912C] transition-colors"
                >
                  Read Our Studio Story
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="lg:col-span-6">
              <div className="relative">
                <div className="aspect-[4/3] overflow-hidden border border-[#191815]/15 bg-[#EAE4D9]">
                  <img
                    src="/images/about-studio.jpg"
                    alt="Dream Drafter architectural blueprints, brass scale ruler, and stone material samples"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 border-x border-b border-[#191815]/15 bg-[#FCFBF8]">
                  {[
                    { value: '120+', label: 'Spaces Completed' },
                    { value: '380K', label: 'Sq. Ft. Drafted' },
                    { value: '100%', label: '3D Pre-Visualized' },
                    { value: '14', label: 'Design Honors' },
                  ].map((stat, i) => (
                    <div
                      key={stat.label}
                      className={`p-4 sm:p-5 ${
                        i < 3 ? 'border-b sm:border-b-0 sm:border-r border-[#191815]/10' : ''
                      }`}
                    >
                      <div className="font-serif text-2xl sm:text-3xl font-medium text-[#191815]">
                        {stat.value}
                      </div>
                      <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#5D5952] mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PROJECTS */}
      <section className="py-20 lg:py-28 bg-[#FCFBF8] border-b border-[#191815]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeading
              index="02"
              eyebrow="Selected Works"
              title="Curated residences & commercial spaces."
              description="Each commission is approached as an architectural monograph—tailored to site, light, and the people who inhabit it."
            />
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#191815] text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#191815] hover:text-[#F6F3ED] transition-colors self-start md:self-auto shrink-0"
            >
              View All 8 Projects
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-14">
            {featuredProjects.map((project, idx) => (
              <div key={project.id} className={idx % 2 === 1 ? 'md:mt-12' : ''}>
                <ProjectCard
                  project={project}
                  aspectClass={idx === 0 || idx === 3 ? 'aspect-[16/11]' : 'aspect-[4/3]'}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BEFORE & AFTER TRANSFORMATION */}
      <section className="py-20 lg:py-28 bg-[#F6F3ED] border-b border-[#191815]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12">
            <div className="lg:col-span-7">
              <SectionHeading
                index="03"
                eyebrow="Spatial Transformation"
                title="From raw structural shell to tactile sanctuary."
                description="Inspect how precision space planning, bespoke oak millwork, and warm limestone finishes transform bare architectural bones."
              />
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <div className="p-5 bg-[#FCFBF8] border border-[#191815]/12 max-w-sm">
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#C4912C]">
                  Case Highlight · Pacific Heights
                </div>
                <p className="text-sm text-[#5D5952] mt-2 leading-relaxed">
                  Reclaimed 260 sq. ft. of dead corridor space, introduced concealed cove lighting,
                  and anchored the axis with honed travertine.
                </p>
              </div>
            </div>
          </div>

          <BeforeAfterSlider
            beforeImage="/images/before-shell.jpg"
            afterImage="/images/after-finished.jpg"
          />
        </div>
      </section>

      {/* 5. SERVICES PREVIEW */}
      <section className="py-20 lg:py-28 bg-[#161513] text-[#F6F3ED] drafting-grid-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <SectionHeading
              index="04"
              eyebrow="Studio Disciplines"
              title="Comprehensive design from blueprint to reveal."
              theme="dark"
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#F6F3ED]/30 text-xs font-medium tracking-[0.16em] uppercase text-[#F6F3ED] hover:bg-[#D6A542] hover:border-[#D6A542] hover:text-[#161513] transition-colors self-start md:self-auto shrink-0"
            >
              Explore Services &amp; Packages
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Interactive Service Selector List */}
            <div className="lg:col-span-6 divide-y divide-white/12 border-y border-white/12">
              {SERVICES.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveServiceIdx(idx)}
                    className={`w-full text-left py-5 px-4 transition-all duration-300 flex items-center justify-between gap-4 ${
                      isActive ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tracking-[0.16em] ${
                          isActive ? 'text-[#D6A542]' : 'text-[#8E887E]'
                        }`}
                      >
                        {service.index}
                      </span>
                      <div>
                        <h3
                          className={`font-serif text-2xl transition-colors ${
                            isActive ? 'text-[#F6F3ED]' : 'text-[#C8C2B6]'
                          }`}
                        >
                          {service.title}
                        </h3>
                        {isActive && (
                          <p className="text-sm text-[#B8B2A6] mt-1.5 leading-relaxed">
                            {service.tagline}
                          </p>
                        )}
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                        isActive ? 'text-[#D6A542] translate-x-1' : 'text-[#8E887E]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Service Preview Card */}
            <div className="lg:col-span-6 bg-[#22201D] border border-white/12 overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] uppercase text-[#D6A542]">
                  <span>Discipline {activeService.index}</span>
                  <span>Typical Timeline · {activeService.timeline}</span>
                </div>
                <p className="text-sm sm:text-base text-[#D8D2C7] leading-relaxed">
                  {activeService.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {activeService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-[#B8B2A6]">
                      <Check className="w-3.5 h-3.5 text-[#D6A542] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 flex items-center justify-between border-t border-white/10">
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#D6A542] hover:text-white transition-colors"
                  >
                    Full Service Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/consultation"
                    className="text-xs tracking-[0.14em] uppercase text-[#F6F3ED] hover:text-[#D6A542] transition-colors"
                  >
                    Inquire &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHAT MAKES DREAM DRAFTER DIFFERENT */}
      <section className="py-20 lg:py-28 bg-[#FCFBF8] border-b border-[#191815]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            index="05"
            eyebrow="The Dream Drafter Difference"
            title="Architectural rigor behind every serene detail."
            description="Great interiors look effortless because hundreds of spatial, structural, and material decisions were resolved on paper first."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#191815]/12">
            {DIFFERENTIATORS.map((item, idx) => {
              const icons = [Ruler, Sparkles, Layers, Compass];
              const Icon = icons[idx % icons.length];
              return (
                <motion.div
                  key={item.index}
                  {...fadeUp}
                  className="p-7 sm:p-8 border-r border-b border-[#191815]/12 bg-[#FCFBF8] hover:bg-[#F6F3ED] transition-colors duration-300 flex flex-col justify-between gap-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.18em] text-[#C4912C]">
                      [{item.index}]
                    </span>
                    <Icon className="w-5 h-5 text-[#191815]/70" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#191815] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#5D5952] leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. DESIGN PROCESS TIMELINE */}
      <section className="py-20 lg:py-28 bg-[#F6F3ED] border-b border-[#191815]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHeading
            index="06"
            eyebrow="Our Methodology"
            title="Five disciplined phases from brief to handover."
            description="A transparent, milestone-driven studio workflow built to protect your timeline, budget, and architectural vision."
          />

          {/* Interactive Phase Tabs */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {PROCESS_PHASES.map((phase, idx) => {
              const selected = idx === activePhaseIdx;
              return (
                <button
                  key={phase.step}
                  type="button"
                  onClick={() => setActivePhaseIdx(idx)}
                  className={`p-4 text-left border transition-all duration-300 ${
                    selected
                      ? 'bg-[#191815] text-[#F6F3ED] border-[#191815]'
                      : 'bg-[#FCFBF8] text-[#191815] border-[#191815]/12 hover:border-[#C4912C]'
                  }`}
                >
                  <div
                    className={`font-mono text-[11px] tracking-[0.18em] ${
                      selected ? 'text-[#D6A542]' : 'text-[#5D5952]'
                    }`}
                  >
                    PHASE {phase.step}
                  </div>
                  <div className="font-serif text-lg mt-1.5 leading-snug">{phase.title}</div>
                </button>
              );
            })}
          </div>

          {/* Active Phase Detail Panel */}
          <div className="mt-6 p-7 sm:p-10 bg-[#FCFBF8] border border-[#191815]/12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#C4912C]">
                Phase {activePhase.step} &middot; {activePhase.duration}
              </div>
              <h3 className="font-serif text-3xl text-[#191815]">{activePhase.title}</h3>
              <p className="text-[#5D5952] text-base leading-relaxed">{activePhase.summary}</p>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-[#191815]/10 lg:pl-8 space-y-3">
              <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#5D5952]">
                Key Phase Deliverables
              </div>
              <ul className="space-y-2.5">
                {activePhase.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2.5 text-sm text-[#191815]">
                    <span className="w-1.5 h-1.5 bg-[#C4912C] shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLIENT TESTIMONIALS */}
      <section className="py-20 lg:py-28 bg-[#FCFBF8]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <div className="flex justify-center mb-6">
            <Quote className="w-8 h-8 text-[#C4912C]/80" strokeWidth={1.3} />
          </div>
          <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#5D5952] mb-6">
            Client Perspectives
          </div>

          <blockquote className="font-serif text-2xl sm:text-3xl lg:text-[2.35rem] leading-[1.3] text-[#191815] font-normal italic">
            &ldquo;{activeTestimonial.quote}&rdquo;
          </blockquote>

          <div className="mt-8 space-y-1">
            <div className="font-medium text-sm tracking-[0.12em] uppercase text-[#191815]">
              {activeTestimonial.author}
            </div>
            <div className="font-mono text-xs text-[#5D5952]">
              {activeTestimonial.role} &middot; {activeTestimonial.project} (
              {activeTestimonial.location})
            </div>
          </div>

          <div className="mt-9 flex items-center justify-center gap-3">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.author}
                type="button"
                onClick={() => setActiveTestimonialIdx(idx)}
                aria-label={`View testimonial from ${t.author}`}
                className={`h-1.5 transition-all duration-300 ${
                  idx === activeTestimonialIdx
                    ? 'w-10 bg-[#C4912C]'
                    : 'w-5 bg-[#191815]/20 hover:bg-[#191815]/40'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONSULTATION CTA BAND */}
      <section className="py-20 lg:py-24 bg-[#161513] text-[#F6F3ED] border-t border-white/10 drafting-grid-dark">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div className="max-w-2xl space-y-4">
            <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-[#D6A542]">
              Begin Your Commission
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.1]">
              Ready to draft a space that feels unmistakably yours?
            </h2>
            <p className="text-[#B8B2A6] text-base leading-relaxed">
              Share your property type, target spaces, and vision. Our principal design team
              reviews every brief personally within 24 business hours.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              to="/consultation"
              className="group inline-flex items-center gap-2.5 px-8 py-4 bg-[#D6A542] text-[#161513] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#F6F3ED] transition-colors duration-300"
            >
              Book a Consultation
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
