import { useMemo } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { type PortfolioProject } from '../../data/projects';
import { getProjectArtworkUrl } from '../../lib/posterArtwork';

interface ProjectCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject, triggerEl: HTMLButtonElement | null) => void;
  className?: string;
}

export function ProjectCard({ project, onSelect, className = '' }: ProjectCardProps) {
  const isVertical = project.format === '9:16';
  const artworkUrl = useMemo(() => getProjectArtworkUrl(project), [project]);

  return (
    <article
      className={`portfolio-flip-item group flex flex-col ${className}`}
      data-flip-id={`project-${project.id}`}
    >
      <button
        type="button"
        onClick={(e) => onSelect(project, e.currentTarget)}
        data-cursor="play"
        aria-label={`Play ${project.title} (${project.format}, ${project.duration})`}
        className={`relative w-full overflow-hidden border border-[var(--border-subtle)] bg-[#0D0E12] text-left transition-colors duration-300 group-hover:border-[var(--border-gold)] focus-visible:border-[#D4AF37] ${
          isVertical ? 'aspect-[9/16]' : 'aspect-video'
        }`}
      >
        {/* Bespoke procedural cinema artwork with subtle scale(1.04) hover motion */}
        {artworkUrl && (
          <img
            src={artworkUrl}
            alt={`${project.title} — ${project.categoryLabel}`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-transparent to-[#070709]/55"
        />

        <div className="relative z-10 flex h-full w-full flex-col justify-between p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <span className="font-meta text-[11px] text-[#D4AF37]">
              {project.number} · {project.format}
            </span>
            <span className="font-meta text-[11px] text-[#F4F4F6]/80">{project.duration}</span>
          </div>

          <div className="my-auto flex flex-col items-center justify-center gap-3 text-center">
            <span className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-[var(--border-gold)] bg-[#070709]/70 text-[#F3DF9B] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#D4AF37] group-hover:text-[#070709]">
              <Play size={16} fill="currentColor" className="ml-0.5" />
            </span>
          </div>

          <div className="flex items-end justify-between gap-3">
            <span className="font-meta text-[10px] text-[#F4F4F6]/75 truncate">{project.hook}</span>
            <ArrowUpRight
              size={15}
              className="shrink-0 text-[#A1A4B0] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F3DF9B]"
            />
          </div>
        </div>
      </button>

      {/* Editorial Metadata Below Media */}
      <div className="mt-4 flex flex-col gap-1.5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-2xl sm:text-[28px] font-normal tracking-[-0.015em] text-[#F4F4F6] m-0">
            <button
              type="button"
              onClick={(e) => onSelect(project, e.currentTarget)}
              className="text-left hover:text-[#F3DF9B] transition-colors"
            >
              {project.title}
            </button>
          </h3>
          <span className="font-meta text-[11px] text-[#707380] shrink-0">
            {project.aspectLabel}
          </span>
        </div>

        <p className="text-sm text-[#A1A4B0] m-0 line-clamp-2">{project.summary}</p>

        <div className="mt-1 font-meta text-[11px] text-[#707380]">{project.stack}</div>
      </div>
    </article>
  );
}
