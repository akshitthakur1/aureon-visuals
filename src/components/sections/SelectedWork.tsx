import { lazy, Suspense, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Flip, gsap, SplitText, useGSAP } from '../../lib/gsap';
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
import { PortfolioDriveCta } from '../motion/PortfolioDriveCta';
import { GoogleDriveIcon } from '../brand/GoogleDriveIcon';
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
  const ctaBandRef = useRef<HTMLDivElement | null>(null);
  const ctaDividerTopRef = useRef<HTMLDivElement | null>(null);
  const ctaHeadlineRef = useRef<HTMLHeadingElement | null>(null);
  const ctaSubRef = useRef<HTMLParagraphElement | null>(null);
  const ctaActionRef = useRef<HTMLDivElement | null>(null);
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

  // Scroll-reveal choreography for the dedicated Full Portfolio Google Drive CTA strip
  useGSAP(
    () => {
      if (reducedMotion || !ctaBandRef.current || !ctaHeadlineRef.current) return;

      const split = SplitText.create(ctaHeadlineRef.current, {
        type: 'lines',
        mask: 'lines',
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ctaBandRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      if (ctaDividerTopRef.current) {
        tl.fromTo(
          ctaDividerTopRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.75, ease: 'power3.out' },
          0,
        );
      }

      tl.from(
        split.lines,
        {
          yPercent: 105,
          duration: 0.85,
          stagger: 0.09,
          ease: 'power4.out',
        },
        0.1,
      );

      if (ctaSubRef.current) {
        tl.from(
          ctaSubRef.current,
          {
            y: 16,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
          },
          0.25,
        );
      }

      if (ctaActionRef.current) {
        tl.from(
          ctaActionRef.current,
          {
            y: 18,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
          },
          0.35,
        );
      }

      return () => {
        split.revert();
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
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
              <span>Explore more edits on Google Drive</span>
              <ArrowUpRight size={13} aria-hidden="true" />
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

        {/* Placement 02: Prominent Editorial Google Drive Portfolio Strip */}
        <div
          ref={ctaBandRef}
          className="mt-24 sm:mt-32 pt-14 sm:pt-20 pb-14 sm:pb-20 relative border-b border-[var(--border-gold)]"
        >
          <div
            ref={ctaDividerTopRef}
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-px origin-left bg-[#D4AF37]/60"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="inline-flex items-center gap-2.5 font-meta text-[11px] text-[#D4AF37]">
                <GoogleDriveIcon className="w-4 h-4" />
                <span>Opens in Google Drive · Full Studio Vault</span>
              </div>

              <h3
                ref={ctaHeadlineRef}
                className="font-display text-[clamp(2.5rem,6.2vw,5.75rem)] leading-[0.9] uppercase tracking-[-0.025em] text-[#F4F4F6] m-0"
              >
                Want to see <span className="text-[#F3DF9B]">more?</span>
              </h3>

              <p
                ref={ctaSubRef}
                className="text-sm sm:text-base text-[#A1A4B0] max-w-[48ch] leading-relaxed m-0"
              >
                Explore our complete collection of edits, motion graphics and visual storytelling
                projects.
              </p>
            </div>

            <div
              ref={ctaActionRef}
              className="lg:col-span-5 flex flex-col items-start lg:items-end gap-3"
            >
              <PortfolioDriveCta variant="editorial" label="View Full Portfolio" />
              <span className="font-meta text-[11px] text-[#707380]">
                Explore more edits on Google Drive
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
