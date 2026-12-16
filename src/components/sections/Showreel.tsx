import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { gsap, useGSAP } from '../../lib/gsap';
import {
  DRIVE_VAULT_URL,
  PORTFOLIO_PROJECTS,
  getDrivePreviewUrl,
  getDriveViewUrl,
  type PortfolioProject,
} from '../../data/projects';
import { MagneticButton } from '../motion/MagneticButton';
import { useBackgroundMusic } from '../motion/BackgroundMusic';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface ShowreelProps {
  onOpenProject: (project: PortfolioProject) => void;
}

const FEATURED_SHOWCASE = PORTFOLIO_PROJECTS[3];

export function Showreel({ onOpenProject }: ShowreelProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [embedActive, setEmbedActive] = useState(false);
  const wasEmbedActiveRef = useRef(false);
  const { pauseForVideo, resumeFromVideo } = useBackgroundMusic();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (embedActive && !wasEmbedActiveRef.current) {
      wasEmbedActiveRef.current = true;
      pauseForVideo();
    } else if (!embedActive && wasEmbedActiveRef.current) {
      wasEmbedActiveRef.current = false;
      resumeFromVideo();
    }
  }, [embedActive, pauseForVideo, resumeFromVideo]);

  useGSAP(
    () => {
      if (reducedMotion || !frameRef.current) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        gsap.fromTo(
          frameRef.current,
          { scale: 0.92, borderRadius: '20px' },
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
              Featured Edit · {FEATURED_SHOWCASE.title}
            </span>
            <a
              href={DRIVE_VAULT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link font-meta text-xs text-[#A1A4B0]"
            >
              <span>Full Drive Archive</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>

          <div
            ref={frameRef}
            style={{ aspectRatio: `${FEATURED_SHOWCASE.width} / ${FEATURED_SHOWCASE.height}` }}
            className="relative w-full max-h-[70vh] overflow-hidden border border-[var(--border-subtle)] bg-[#0D0E12]"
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
              <div className="group relative h-full w-full">
                <img
                  src={FEATURED_SHOWCASE.posterSrc}
                  alt={FEATURED_SHOWCASE.title}
                  width={FEATURED_SHOWCASE.width}
                  height={FEATURED_SHOWCASE.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                {/* Minimal bottom control bar keeping the frame clean & unobstructed */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-center justify-between gap-4 bg-gradient-to-t from-[#070709]/85 to-transparent p-5 sm:p-8">
                  <span className="font-meta text-[11px] text-[#F4F4F6]/85">
                    {FEATURED_SHOWCASE.categoryLabel} · {FEATURED_SHOWCASE.duration}
                  </span>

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
