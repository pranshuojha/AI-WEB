import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, ProjectCategory, SpaceSector } from '../data/studioData';
import { ProjectCard } from '../components/ProjectCard';
import { SectionHeading } from '../components/SectionHeading';

const CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'Living Rooms',
  'Bedrooms',
  'Kitchens',
  'Bathrooms',
  'Offices',
  'Commercial Spaces',
];

const SECTORS: ('All' | SpaceSector)[] = ['All', 'Residential', 'Commercial'];

export const PortfolioPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [selectedSector, setSelectedSector] = useState<'All' | SpaceSector>('All');

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const catMatch = selectedCategory === 'All' || project.category === selectedCategory;
      const sectorMatch = selectedSector === 'All' || project.sector === selectedSector;
      return catMatch && sectorMatch;
    });
  }, [selectedCategory, selectedSector]);

  return (
    <div className="pt-28 pb-24 bg-[#F6F3ED] min-h-screen">
      {/* Header */}
      <section className="pb-14 border-b border-[#191815]/10 drafting-grid-bg">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-8">
          <SectionHeading
            index="ARCHIVE"
            eyebrow="Portfolio & Case Studies"
            title="Architectural interiors across residential & commercial typologies."
            description="Explore completed residences, bespoke kitchens, private studies, hospitality lounges, and flagship commercial spaces drafted by our studio."
          />

          {/* Filters Bar */}
          <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pt-8 border-t border-[#191815]/10">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by space category">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 text-xs tracking-[0.12em] uppercase transition-all duration-200 border ${
                      active
                        ? 'bg-[#191815] text-[#F6F3ED] border-[#191815]'
                        : 'bg-[#FCFBF8] text-[#5D5952] border-[#191815]/12 hover:border-[#C4912C] hover:text-[#191815]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 self-start lg:self-auto" role="group" aria-label="Filter by sector">
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#5D5952] mr-1">
                Sector:
              </span>
              {SECTORS.map((sector) => {
                const active = selectedSector === sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => setSelectedSector(sector)}
                    className={`px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors border ${
                      active
                        ? 'bg-[#C4912C] text-[#161513] border-[#C4912C] font-medium'
                        : 'bg-transparent text-[#5D5952] border-[#191815]/15 hover:text-[#191815]'
                    }`}
                  >
                    {sector}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pt-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between mb-8 font-mono text-[11px] tracking-[0.16em] uppercase text-[#5D5952]">
            <span>
              Showing {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'Commission' : 'Commissions'}
            </span>
            {(selectedCategory !== 'All' || selectedSector !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedSector('All');
                }}
                className="text-[#C4912C] hover:text-[#191815] transition-colors"
              >
                Reset Filters &times;
              </button>
            )}
          </div>

          {filteredProjects.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14"
            >
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </motion.div>
          ) : (
            <div className="py-20 text-center bg-[#FCFBF8] border border-[#191815]/10 px-6">
              <p className="font-serif text-2xl text-[#191815]">
                No projects match both &ldquo;{selectedCategory}&rdquo; and &ldquo;{selectedSector}
                &rdquo;.
              </p>
              <p className="text-sm text-[#5D5952] mt-2">
                Try resetting filters to browse our complete residential and commercial portfolio.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedSector('All');
                }}
                className="mt-6 px-6 py-2.5 bg-[#191815] text-[#F6F3ED] text-xs tracking-[0.16em] uppercase hover:bg-[#C4912C] hover:text-[#191815] transition-colors"
              >
                Show All Projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mt-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="p-8 sm:p-12 bg-[#161513] text-[#F6F3ED] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#D6A542]">
              Have a Space in Mind?
            </div>
            <h3 className="font-serif text-3xl mt-2">
              Let&apos;s discuss the architectural potential of your property.
            </h3>
          </div>
          <Link
            to="/consultation"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#D6A542] text-[#161513] text-xs font-semibold tracking-[0.16em] uppercase hover:bg-[#F6F3ED] transition-colors shrink-0"
          >
            Book Consultation
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
