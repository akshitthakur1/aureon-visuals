import { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { gsap, useGSAP } from '../../lib/gsap';
import {
  DRIVE_VAULT_URL,
  PORTFOLIO_PROJECTS,
  getDrivePreviewUrl,
  getDriveViewUrl,
  type PortfolioProject,
} from '../../data/projects';
import { getProjectArtworkUrl } from '../../lib/posterArtwork';
import { AureonLogo } from '../brand/AureonLogo';
import { MagneticButton } from '../motion/MagneticButton';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ShowreelProps {
  onOpenProject: (project: PortfolioProject) => void;
}

const FEATURED_SHOWCASE = PORTFOLIO_PROJECTS[3];

export function Showreel({ onOpenProject }: ShowreelProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [embedActive, setEmbedActive] = useState(false);
  const reducedMotion = useReducedMotion();

  const posterUrl = useMemo(() => getProjectArtworkUrl(FEATURED_SHOWCASE), []);

  useGSAP(
    () => {
      if (reducedMotion || !frameRef.current) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.fromTo(
          frameRef.current,
          { scale: 0.9, borderRadius: '20px' },
          {
            scale: 1,
            borderRadius: '4px',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 84%',
              end: 'top 20%',
              scrub: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="showreel"
      ref={sectionRef}
      aria-label="Featured showcase edit"
      className="relative bg-[#070709] py-16 sm:py-24"
    >
      <div className="aureon-container">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-4">
            <span className="font-meta text-xs text-[#D4AF37]">
              Featured Edit · {FEATURED_SHOWCASE.aspectLabel}
            </span>
            <span className="font-meta text-xs text-[#A1A4B0]">
              {FEATURED_SHOWCASE.format} · {FEATURED_SHOWCASE.duration}
            </span>
          </div>

          <div
            ref={frameRef}
            className="relative w-full aspect-video max-h-[70vh] overflow-hidden border border-[var(--border-subtle)] bg-[#0D0E12]"
            data-cursor={!embedActive ? 'play' : undefined}
          >
            {embedActive ? (
              <div className="relative h-full w-full bg-[#070709]">
                <iframe
                  src={getDrivePreviewUrl(FEATURED_SHOWCASE.driveFileId)}
                  title={FEATURED_SHOWCASE.title}
                  className="h-full w-full border-0"
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
                <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
                  <a
                    href={getDriveViewUrl(FEATURED_SHOWCASE.driveFileId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="frosted-obsidian inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs text-[#F3DF9B] hover:border-[var(--border-gold)]"
                  >
                    <span>Open in Drive</span>
                    <ArrowUpRight size={13} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setEmbedActive(false)}
                    aria-label="Close inline featured player"
                    className="frosted-obsidian flex h-9 w-9 items-center justify-center rounded-full text-[#F4F4F6] hover:text-[#F3DF9B]"
                  >
                    <X size={15} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="group relative flex h-full w-full flex-col justify-between p-6 sm:p-10 lg:p-12">
                {posterUrl && (
                  <img
                    src={posterUrl}
                    alt={`${FEATURED_SHOWCASE.title} — editorial visual frame`}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/90 via-[#070709]/25 to-[#070709]/65"
                />

                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <AureonLogo className="w-8 h-8 opacity-90" />
                    <span className="font-meta text-[11px] text-[#F3DF9B]">
                      {FEATURED_SHOWCASE.hook}
                    </span>
                  </div>

                  <a
                    href={DRIVE_VAULT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 font-meta text-[11px] text-[#F4F4F6]/80 hover:text-[#F3DF9B] transition-colors"
                  >
                    <span>Full Drive Archive</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                  <div>
                    <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl uppercase tracking-[-0.02em] text-[#F4F4F6] m-0">
                      {FEATURED_SHOWCASE.title}
                    </h2>
                    <p className="mt-2 max-w-[48ch] text-xs sm:text-sm text-[#A1A4B0] m-0 hidden sm:block">
                      {FEATURED_SHOWCASE.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
                    <MagneticButton strength={6}>
                      <button
                        type="button"
                        onClick={() => setEmbedActive(true)}
                        className="inline-flex items-center gap-2.5 rounded-full bg-[#D4AF37] px-5 py-3 text-xs font-medium uppercase tracking-[0.1em] text-[#070709] hover:bg-[#F3DF9B] transition-colors min-h-[44px] whitespace-nowrap"
                      >
                        <Play size={14} fill="currentColor" />
                        <span>Play Featured Edit</span>
                      </button>
                    </MagneticButton>

                    <button
                      type="button"
                      onClick={() => onOpenProject(FEATURED_SHOWCASE)}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border-medium)] bg-[#070709]/75 px-4 py-3 text-xs font-medium uppercase tracking-[0.08em] text-[#F4F4F6] hover:border-[var(--border-gold)] hover:text-[#F3DF9B] transition-colors min-h-[44px] whitespace-nowrap"
                    >
                      <span>Open Theater</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
