import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { type PortfolioProject } from '../../data/projects';
import { VideoPlayer } from './VideoPlayer';
import { useSmoothScroll } from '../motion/SmoothScroll';

interface ProjectViewerProps {
  project: PortfolioProject | null;
  allProjects: PortfolioProject[];
  onClose: () => void;
  onSelectProject: (project: PortfolioProject) => void;
  returnFocusTo: React.RefObject<HTMLElement | null>;
}

export function ProjectViewer({
  project,
  allProjects,
  onClose,
  onSelectProject,
  returnFocusTo,
}: ProjectViewerProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const { lockScroll, unlockScroll } = useSmoothScroll();

  useEffect(() => {
    if (!project) return;

    const focusTargetToRestore = returnFocusTo.current;
    lockScroll();
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      unlockScroll();
      focusTargetToRestore?.focus();
    };
  }, [project, onClose, lockScroll, unlockScroll, returnFocusTo]);

  if (!project) return null;

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = allProjects[(currentIdx - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIdx + 1) % allProjects.length];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="viewer-project-title"
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#070709]/96 backdrop-blur-2xl px-4 sm:px-8 py-4 sm:py-6 overflow-y-auto"
    >
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-meta text-xs text-[#D4AF37]">
            {String(project.id).padStart(2, '0')} / {String(allProjects.length).padStart(2, '0')}
          </span>
          <span className="text-[#464954]">·</span>
          <span className="font-meta text-xs text-[#A1A4B0]">{project.categoryLabel}</span>
          <span className="text-[#464954]">·</span>
          <span className="font-meta text-xs text-[#707380]">
            {project.width}×{project.height}
          </span>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close project viewer"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-medium)] bg-[#0D0E12] text-[#F4F4F6] hover:border-[#D4AF37] hover:text-[#F3DF9B] transition-colors"
        >
          <X size={18} />
        </button>
      </div>

      {/* Main Theater Stage */}
      <div className="mx-auto my-auto grid w-full max-w-[1360px] grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12 py-6">
        <div className="lg:col-span-8 flex justify-center">
          <VideoPlayer key={project.id} project={project} autoActivate />
        </div>

        <div className="lg:col-span-4 flex flex-col gap-5">
          <div className="font-meta text-xs text-[#D4AF37]">{project.categoryLabel}</div>
          <h2
            id="viewer-project-title"
            className="font-display text-3xl sm:text-5xl uppercase tracking-[-0.02em] text-[#F4F4F6] m-0"
          >
            {project.title}
          </h2>
          <p className="text-sm sm:text-base text-[#A1A4B0] leading-relaxed m-0">
            {project.summary}
          </p>

          <dl className="grid grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-5 m-0">
            <div>
              <dt className="font-meta text-[10px] text-[#707380]">Duration</dt>
              <dd className="mt-1 text-sm text-[#F4F4F6] m-0">{project.duration}</dd>
            </div>
            <div>
              <dt className="font-meta text-[10px] text-[#707380]">Format</dt>
              <dd className="mt-1 text-sm text-[#F4F4F6] m-0">{project.format}</dd>
            </div>
            <div className="col-span-2">
              <dt className="font-meta text-[10px] text-[#707380]">Craft &amp; Pipeline</dt>
              <dd className="mt-1 text-sm text-[#F4F4F6] m-0">{project.stack}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Bottom Prev / Next Controls */}
      <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
        <button
          type="button"
          onClick={() => onSelectProject(prevProject)}
          className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[#A1A4B0] hover:text-[#F3DF9B] transition-colors min-h-[44px]"
        >
          <ArrowLeft size={15} />
          <span className="hidden sm:inline">{prevProject.title}</span>
          <span className="sm:hidden">Previous</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectProject(nextProject)}
          className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.08em] text-[#A1A4B0] hover:text-[#F3DF9B] transition-colors min-h-[44px]"
        >
          <span className="hidden sm:inline">{nextProject.title}</span>
          <span className="sm:hidden">Next</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
