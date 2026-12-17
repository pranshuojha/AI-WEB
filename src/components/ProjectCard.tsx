import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/studioData';

interface ProjectCardProps {
  project: ProjectItem;
  aspectClass?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  aspectClass = 'aspect-[4/3]',
}) => {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <Link
        to={`/portfolio/${project.slug}`}
        className="block relative overflow-hidden bg-[#EAE4D9] border border-[#191815]/10"
      >
        <div className={`w-full ${aspectClass} overflow-hidden`}>
          <img
            src={project.heroImage}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <div className="absolute top-3.5 left-3.5 px-2.5 py-1 bg-[#161513]/80 backdrop-blur-sm text-[#F6F3ED] font-mono text-[10px] tracking-[0.18em] uppercase">
          {project.code}
        </div>
        <div className="absolute bottom-3.5 right-3.5 w-9 h-9 bg-[#F6F3ED]/95 text-[#191815] flex items-center justify-center opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </Link>

      <div className="pt-4 flex flex-col gap-1.5">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-[#5D5952]">
          <span>
            {project.category} &middot; {project.sector}
          </span>
          <span>{project.areaSqFt}</span>
        </div>
        <Link
          to={`/portfolio/${project.slug}`}
          className="font-serif text-2xl font-medium text-[#191815] group-hover:text-[#C4912C] transition-colors"
        >
          {project.title}
        </Link>
        <p className="text-sm text-[#5D5952] leading-relaxed line-clamp-2">
          {project.subtitle}
        </p>
        <span className="font-mono text-[11px] text-[#5D5952]/80 mt-0.5">
          {project.location} &middot; {project.year}
        </span>
      </div>
    </motion.article>
  );
};
