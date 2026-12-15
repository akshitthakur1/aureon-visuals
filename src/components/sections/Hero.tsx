import { useRef } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP } from '../../lib/gsap';
import { HeroStarfield } from './HeroStarfield';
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
      <div className="lg:sticky lg:top-0 min-h-[100svh] lg:h-[100svh] flex flex-col justify-between overflow-hidden px-5 sm:px-8 pt-24 pb-8 sm:pb-12">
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

        {/* Unboxed, whisper-quiet editorial footer line inside Hero */}
        <div
          ref={subRef}
          className="relative z-10 w-full max-w-[1460px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
        >
          <p className="text-xs sm:text-sm text-[#A1A4B0] max-w-[46ch] m-0">
            Independent creative studio crafting high-retention edits, cinematic narratives and
            motion-driven visual experiences.
          </p>

          <MagneticButton strength={8}>
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#work', -16);
              }}
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--border-gold)] bg-[#0D0E12]/70 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.1em] text-[#F3DF9B] hover:bg-[#D4AF37] hover:text-[#070709] transition-colors duration-300"
            >
              <span>Explore Selected Work</span>
              <span aria-hidden="true">↓</span>
            </a>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
