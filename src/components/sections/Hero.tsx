import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '../../lib/gsap';
import { HeroStarfield } from './HeroStarfield';
import { PortfolioDriveCta } from '../motion/PortfolioDriveCta';
import { MagneticButton } from '../motion/MagneticButton';
import { useSmoothScroll } from '../motion/SmoothScroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface HeroProps {
  revealReady: boolean;
}

export function Hero({ revealReady }: HeroProps) {
  const stageRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const subRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);
  const hasEnteredRef = useRef(false);

  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!stageRef.current) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        ScrollTrigger.create({
          trigger: stageRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
          },
        });

        if (headlineRef.current) {
          gsap.to(headlineRef.current, {
            y: -52,
            opacity: 0.08,
            filter: 'blur(8px)',
            ease: 'none',
            scrollTrigger: {
              trigger: stageRef.current,
              start: '34% top',
              end: '92% top',
              scrub: true,
            },
          });
        }

        if (subRef.current) {
          gsap.to(subRef.current, {
            opacity: 0,
            y: -20,
            ease: 'none',
            scrollTrigger: {
              trigger: stageRef.current,
              start: '20% top',
              end: '65% top',
              scrub: true,
            },
          });
        }

        return () => {
          progressRef.current = 0;
        };
      });

      return () => mm.revert();
    },
    { scope: stageRef },
  );

  useGSAP(
    () => {
      if (!revealReady || hasEnteredRef.current || reducedMotion) return;
      hasEnteredRef.current = true;

      const headline = headlineRef.current;
      if (!headline) return;

      const split = SplitText.create(headline, {
        type: 'lines',
        mask: 'lines',
      });

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from(split.lines, {
        yPercent: 108,
        duration: 1.05,
        stagger: 0.11,
      });

      if (subRef.current) {
        tl.from(
          subRef.current,
          {
            y: 16,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          0.34,
        );
      }

      return () => {
        split.revert();
      };
    },
    { scope: stageRef, dependencies: [revealReady, reducedMotion] },
  );

  return (
    <section
      id="top"
      ref={stageRef}
      aria-label="Aureon Visuals introduction"
      className="relative bg-[#070709] min-h-[100svh] lg:h-[168svh]"
    >
      <div className="lg:sticky lg:top-0 min-h-[100svh] lg:h-[100svh] flex flex-col justify-between overflow-hidden px-5 sm:px-8 pt-24 pb-20 sm:pb-22">
        <HeroStarfield progressRef={progressRef} />

        {/* Empty top spacer keeping Studio Finity's open upper sky */}
        <div aria-hidden="true" className="h-4" />

        {/* Wide 2-Line Monumental Editorial Centerpiece */}
        <div className="relative z-10 my-auto w-full max-w-[1460px] mx-auto text-center">
          <h1 ref={headlineRef} className="editorial-hero-title m-0">
            Where Precision
            <br />
            <span className="text-[#F3DF9B]">Meets Prestige.</span>
          </h1>
        </div>

        {/* Unboxed editorial bottom slate with Primary Full Portfolio CTA & Secondary Contact */}
        <div
          ref={subRef}
          className="relative z-10 w-full max-w-[1460px] mx-auto flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left"
        >
          <div className="flex flex-col gap-1.5">
            <p className="text-xs sm:text-sm text-[#A1A4B0] max-w-[46ch] m-0">
              Independent creative studio crafting high-retention edits, cinematic narratives and
              motion-driven visual experiences.
            </p>
            <span className="font-meta text-[10px] text-[#707380]">
              Available Worldwide · Video Editing &amp; Motion Design
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-3 shrink-0">
            <PortfolioDriveCta variant="hero" label="View Full Portfolio" />

            <MagneticButton strength={6}>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#contact', -20);
                }}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-medium)] bg-[#0D0E12]/65 px-5 py-3 text-xs font-medium uppercase tracking-[0.08em] text-[#F4F4F6] hover:border-[var(--border-gold)] hover:text-[#F3DF9B] transition-colors duration-300 min-h-[44px]"
              >
                <span>Get in Touch</span>
                <ArrowUpRight size={14} />
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
