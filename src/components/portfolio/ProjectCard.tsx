import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { gsap } from '../../lib/gsap';
import { type PortfolioProject } from '../../data/projects';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ProjectCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject, triggerEl: HTMLButtonElement | null) => void;
  className?: string;
}

export function ProjectCard({ project, onSelect, className = '' }: ProjectCardProps) {
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [previewPlaying, setPreviewPlaying] = useState(false);

  const isFineHover = useMediaQuery('(pointer: fine) and (hover: hover)');
  const reducedMotion = useReducedMotion();
  const canHoverPreview = isFineHover && !reducedMotion;

  const handlePointerEnter = () => {
    if (!canHoverPreview) return;

    if (mediaWrapRef.current) {
      gsap.to(mediaWrapRef.current, {
        scale: 1.04,
        duration: 0.55,
        ease: 'power3.out',
      });
    }

    if (veilRef.current) {
      gsap.to(veilRef.current, {
        opacity: 1,
        duration: 0.4,
        ease: 'power3.out',
      });
    }

    const vid = videoRef.current;
    if (vid) {
      vid.currentTime = 0;
      vid
        .play()
        .then(() => {
          setPreviewPlaying(true);
        })
        .catch(() => {
          setPreviewPlaying(false);
        });
    }
  };

  const handlePointerLeave = () => {
    if (mediaWrapRef.current) {
      gsap.to(mediaWrapRef.current, {
        scale: 1,
        duration: 0.55,
        ease: 'power3.out',
      });
    }

    if (veilRef.current) {
      gsap.to(veilRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: 'power3.out',
      });
    }

    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
    }
    setPreviewPlaying(false);
  };

  return (
    <article
      className={`portfolio-flip-item group flex flex-col ${className}`}
      data-flip-id={`project-${project.id}`}
    >
      <button
        type="button"
        onClick={(e) => onSelect(project, e.currentTarget)}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        data-cursor="play"
        aria-label={`Play ${project.title} (${project.format}, ${project.duration})`}
        style={{ aspectRatio: `${project.width} / ${project.height}` }}
        className="relative w-full overflow-hidden border border-[var(--border-subtle)] bg-[#0D0E12] text-left transition-colors duration-300 group-hover:border-[var(--border-gold)] focus-visible:border-[#D4AF37]"
      >
        <div ref={mediaWrapRef} className="relative h-full w-full will-change-transform">
          <img
            src={project.posterSrc}
            alt={project.title}
            width={project.width}
            height={project.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover block"
          />

          <video
            ref={videoRef}
            src={project.previewSrc}
            muted
            playsInline
            loop
            preload="none"
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out ${
              previewPlaying ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>

        {/* Very subtle dark hover veil — zero heavy overlays or text clutter */}
        <div
          ref={veilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#070709]/25 opacity-0"
        />

        {/* Minimal Play Icon (always visible cleanly on touch, subtle on desktop) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3.5 right-3.5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#F4F4F6]/30 bg-[#070709]/65 text-[#F4F4F6] backdrop-blur-sm transition-all duration-300 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#070709]"
        >
          <Play size={14} fill="currentColor" className="ml-0.5" />
        </span>
      </button>

      {/* Clean Title & Small Category Label Below Thumbnail */}
      <div className="mt-3.5 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-xl sm:text-[26px] font-normal tracking-[-0.015em] text-[#F4F4F6] m-0">
          <button
            type="button"
            onClick={(e) => onSelect(project, e.currentTarget)}
            className="text-left hover:text-[#F3DF9B] transition-colors"
          >
            {project.title}
          </button>
        </h3>
        <span className="font-meta text-[11px] text-[#707380] shrink-0">
          {project.categoryLabel}
        </span>
      </div>
    </article>
  );
}
