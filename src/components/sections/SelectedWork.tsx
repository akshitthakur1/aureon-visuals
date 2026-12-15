import { lazy, Suspense, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Flip, gsap, useGSAP } from '../../lib/gsap';
import {
  DRIVE_VAULT_URL,
  PORTFOLIO_PROJECTS,
  getPortfolioFilters,
  type PortfolioProject,
  type ProjectCategory,
  type ProjectFilterKey,
} from '../../data/projects';
import { ProjectCard } from '../portfolio/ProjectCard';
import { ProjectFilter } from '../portfolio/ProjectFilter';
import { useSmoothScroll } from '../motion/SmoothScroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const SelectedWorkGlobe = lazy(() =>
  import('./SelectedWorkGlobe').then((mod) => ({ default: mod.SelectedWorkGlobe })),
);

interface SelectedWorkProps {
  onOpenProject: (project: PortfolioProject, triggerEl?: HTMLButtonElement | null) => void;
}

export function SelectedWork({ onOpenProject }: SelectedWorkProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const flipStateRef = useRef<ReturnType<typeof Flip.getState> | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterKey>('all');
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  const filters = useMemo(() => getPortfolioFilters(PORTFOLIO_PROJECTS), []);

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) =>
      project.categories.includes(activeFilter as ProjectCategory),
    );
  }, [activeFilter]);

  const handleFilterChange = (nextKey: ProjectFilterKey) => {
    if (nextKey === activeFilter) return;
    if (!reducedMotion && gridRef.current) {
      flipStateRef.current = Flip.getState(
        gridRef.current.querySelectorAll('.portfolio-flip-item'),
      );
    }
    setActiveFilter(nextKey);
  };

  useGSAP(
    () => {
      if (reducedMotion || !flipStateRef.current) return;
      const state = flipStateRef.current;
      flipStateRef.current = null;

      Flip.from(state, {
        duration: 0.55,
        ease: 'power3.out',
        stagger: 0.04,
        absolute: false,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' },
          ),
      });
    },
    { scope: sectionRef, dependencies: [activeFilter, reducedMotion] },
  );

  const shortProjects = visibleProjects.filter((p) => p.type === 'short');
  const longProjects = visibleProjects.filter((p) => p.type === 'long');

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="selected-work-heading"
      className="relative bg-[#070709]"
    >
      {/* Part A: Studio Finity-Inspired 3D Orbiting Selected Work Stage */}
      <div className="relative h-[86svh] sm:h-[95svh] lg:h-[118svh] overflow-hidden">
        <div className="sticky top-0 h-[86svh] sm:h-[95svh] lg:h-[100svh] w-full flex items-center justify-center overflow-hidden">
          {/* Monumental Centered Typography Layer */}
          <div className="pointer-events-none relative z-0 flex flex-col items-center justify-center text-center px-4 select-none">
            <h2 id="selected-work-heading" className="editorial-work-title m-0">
              Selected
              <br />
              Work
            </h2>
          </div>

          {/* 3D Orbiting Canvas Layer */}
          <div className="absolute inset-0 z-10">
            <Suspense fallback={null}>
              <SelectedWorkGlobe
                projects={PORTFOLIO_PROJECTS}
                onSelectProject={(project) => onOpenProject(project)}
              />
            </Suspense>
          </div>

          {/* Radial Edge Vignette matching Studio Finity */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-15 bg-[radial-gradient(circle_at_50%_50%,transparent_48%,rgba(7,7,9,0.82)_100%)]"
          />

          {/* Centered Action Pill echoing Studio Finity's "View works ->" */}
          <div className="pointer-events-none absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('#work-archive', -24)}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#F4F4F6] px-5 py-2.5 text-xs font-medium text-[#070709] hover:bg-[#F3DF9B] transition-colors min-h-[44px] whitespace-nowrap shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
            >
              <span>Browse Archive</span>
              <ArrowDown size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* Part B: Curated Portfolio Archive & Filter Grid */}
      <div
        id="work-archive"
        className="aureon-container pt-14 sm:pt-20 pb-[var(--section-space)] border-t border-[var(--border-subtle)]"
      >
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-14 sm:mb-18">
          <div className="flex flex-wrap items-center gap-6">
            <span className="font-meta text-xs text-[#D4AF37]">Curated Vault · 06 Edits</span>
            <a
              href={DRIVE_VAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link font-meta text-xs text-[#A1A4B0]"
            >
              <span>Google Drive Folder</span>
              <ArrowUpRight size={13} />
            </a>
          </div>

          <ProjectFilter
            filters={filters}
            activeFilter={activeFilter}
            onChange={handleFilterChange}
          />
        </div>

        {/* Asymmetric Editorial Gallery Preserving True 9:16 & 16:9 Proportions */}
        <div ref={gridRef} className="flex flex-col gap-20 sm:gap-28">
          {shortProjects.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-8 pb-3 border-b border-[var(--border-subtle)]">
                <span className="font-meta text-[11px] text-[#F3DF9B]">Vertical Series · 9:16</span>
                <span className="font-meta text-[11px] text-[#707380]">
                  Reels · Shorts · Documentary · 2D Motion
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {shortProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={onOpenProject}
                    className={`lg:col-span-4 ${
                      idx === 1 ? 'lg:mt-14' : idx === 2 ? 'lg:mt-6' : ''
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {longProjects.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-8 pb-3 border-b border-[var(--border-subtle)]">
                <span className="font-meta text-[11px] text-[#F3DF9B]">
                  Widescreen Series · 16:9
                </span>
                <span className="font-meta text-[11px] text-[#707380]">
                  YouTube · Finance · Talking-Head
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {longProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onSelect={onOpenProject}
                    className={
                      idx === 0 && longProjects.length === 3
                        ? 'lg:col-span-12'
                        : longProjects.length === 1
                          ? 'lg:col-span-10 lg:col-start-2'
                          : 'lg:col-span-6'
                    }
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
