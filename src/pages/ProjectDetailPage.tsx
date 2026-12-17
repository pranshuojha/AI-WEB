import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Maximize2,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/studioData';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;
  const nextProject =
    projectIndex >= 0 ? PROJECTS[(projectIndex + 1) % PROJECTS.length] : PROJECTS[0];

  const [lightboxImage, setLightboxImage] = useState<{ url: string; caption: string } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!project) {
    return (
      <div className="min-h-[75vh] pt-36 pb-20 px-6 flex flex-col items-center justify-center text-center bg-[#F6F3ED]">
        <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#C4912C]">
          404 · Project Monograph Not Found
        </span>
        <h1 className="font-serif text-4xl mt-3 text-[#191815]">
          This project archive entry could not be located.
        </h1>
        <Link
          to="/portfolio"
          className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-[#191815] text-[#F6F3ED] text-xs tracking-[0.16em] uppercase hover:bg-[#C4912C] hover:text-[#191815] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <article className="bg-[#F6F3ED] pt-20">
      {/* Hero Banner */}
      <section className="relative h-[68vh] sm:h-[78vh] bg-[#161513] overflow-hidden">
        <img
          src={project.heroImage}
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161513] via-[#161513]/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 text-[#F6F3ED]">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] uppercase text-[#D8D2C7] hover:text-[#D6A542] transition-colors mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Projects
          </Link>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.2em] uppercase text-[#D6A542] mb-3">
            <span>{project.code}</span>
            <span>&middot;</span>
            <span>{project.category}</span>
            <span>&middot;</span>
            <span>{project.sector}</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-medium leading-[1.06]">
            {project.title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#D8D2C7] max-w-2xl">
            {project.subtitle}
          </p>
        </div>
      </section>

      {/* Architectural Specs Strip */}
      <section className="bg-[#FCFBF8] border-b border-[#191815]/12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#191815]/10">
          {[
            { label: 'Location', value: project.location },
            { label: 'Interior Area', value: project.areaSqFt },
            { label: 'Timeline', value: project.duration },
            { label: 'Completed', value: project.year },
          ].map((spec) => (
            <div key={spec.label} className="py-5 md:px-6 first:pl-0">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#5D5952]">
                {spec.label}
              </div>
              <div className="font-serif text-xl text-[#191815] mt-1">{spec.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Case Study Narrative & Materials */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#C4912C]">
                01 · Project Summary
              </span>
              <p className="mt-3 font-serif text-2xl sm:text-3xl leading-[1.35] text-[#191815]">
                {project.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#191815]/12">
              <div>
                <h2 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#191815] mb-2.5">
                  The Client Brief
                </h2>
                <p className="text-sm text-[#5D5952] leading-relaxed">{project.brief}</p>
              </div>
              <div>
                <h2 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#191815] mb-2.5">
                  Spatial Challenge
                </h2>
                <p className="text-sm text-[#5D5952] leading-relaxed">{project.challenge}</p>
              </div>
            </div>

            <div className="pt-6 border-t border-[#191815]/12">
              <h2 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#191815] mb-2.5">
                Architectural Concept &amp; Execution
              </h2>
              <p className="text-base text-[#5D5952] leading-relaxed">{project.concept}</p>
            </div>

            <div className="pt-6 border-t border-[#191815]/12">
              <h2 className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#191815] mb-4">
                Measured Outcomes
              </h2>
              <ul className="space-y-3">
                {project.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-3 text-sm text-[#191815]">
                    <CheckCircle2 className="w-4 h-4 text-[#C4912C] shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Material Palette Sidebar */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="p-7 sm:p-8 bg-[#FCFBF8] border border-[#191815]/12">
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#C4912C] mb-2">
                Material Specification
              </div>
              <h2 className="font-serif text-2xl text-[#191815] mb-6">
                Curated Finish Palette
              </h2>
              <div className="space-y-4">
                {project.materials.map((mat) => (
                  <div
                    key={mat.name}
                    className="flex items-center gap-4 pb-4 border-b border-[#191815]/8 last:border-b-0 last:pb-0"
                  >
                    <div
                      className="w-12 h-12 shrink-0 border border-[#191815]/15"
                      style={{ backgroundColor: mat.hex }}
                      aria-hidden="true"
                    />
                    <div>
                      <div className="font-medium text-sm text-[#191815]">{mat.name}</div>
                      <div className="font-mono text-[11px] text-[#5D5952] mt-0.5">
                        {mat.origin}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-7 bg-[#161513] text-[#F6F3ED] space-y-4">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#D6A542]">
                Commission Similar Scope
              </div>
              <h3 className="font-serif text-2xl">
                Envisioning a {project.category.toLowerCase().replace(/s$/, '')} transformation?
              </h3>
              <p className="text-sm text-[#B8B2A6] leading-relaxed">
                Book an architectural consultation to review your floorplan, timeline, and finish
                priorities with our senior team.
              </p>
              <Link
                to="/consultation"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#D6A542] text-[#161513] text-xs font-semibold tracking-[0.15em] uppercase hover:bg-[#F6F3ED] transition-colors"
              >
                Schedule Consultation
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Gallery Plates */}
      <section className="py-16 bg-[#FCFBF8] border-y border-[#191815]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#C4912C]">
                Photographic Plates
              </div>
              <h2 className="font-serif text-3xl text-[#191815] mt-1">
                Spatial Views &amp; Craft Details
              </h2>
            </div>
            <span className="hidden sm:inline font-mono text-[11px] text-[#5D5952]">
              Click any plate to inspect full screen
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.gallery.map((item, idx) => (
              <figure
                key={`${item.url}-${idx}`}
                className={idx === 0 ? 'md:col-span-2' : ''}
              >
                <button
                  type="button"
                  onClick={() => setLightboxImage(item)}
                  className="group relative w-full overflow-hidden border border-[#191815]/12 bg-[#EAE4D9] block text-left"
                >
                  <div className={idx === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}>
                    <img
                      src={item.url}
                      alt={item.caption}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="absolute top-4 right-4 w-9 h-9 bg-[#161513]/75 text-[#F6F3ED] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </button>
                <figcaption className="mt-3 flex items-baseline gap-3 text-sm text-[#5D5952]">
                  <span className="font-mono text-[11px] text-[#C4912C]">
                    PLATE 0{idx + 1}
                  </span>
                  <span>{item.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project Bar */}
      <section className="py-16 bg-[#F6F3ED]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#5D5952]">
              Next Case Study
            </div>
            <Link
              to={`/portfolio/${nextProject.slug}`}
              className="group inline-flex items-center gap-3 font-serif text-3xl sm:text-4xl text-[#191815] hover:text-[#C4912C] transition-colors mt-1"
            >
              <span>{nextProject.title}</span>
              <ArrowRight className="w-6 h-6 transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>
          <Link
            to="/portfolio"
            className="px-6 py-3 border border-[#191815]/25 text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#191815] hover:text-[#F6F3ED] transition-colors"
          >
            Back to Archive
          </Link>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-[#161513]/94 backdrop-blur-md flex flex-col items-center justify-center p-5 sm:p-10"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close image preview"
              className="absolute top-6 right-6 w-11 h-11 border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-[#161513] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full space-y-4"
            >
              <img
                src={lightboxImage.url}
                alt={lightboxImage.caption}
                className="w-full max-h-[78vh] object-contain mx-auto"
              />
              <p className="text-center text-sm text-[#D8D2C7]">{lightboxImage.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
};
