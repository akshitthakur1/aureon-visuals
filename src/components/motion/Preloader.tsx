import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { AureonLogo } from '../brand/AureonLogo';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface PreloaderProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

/**
 * Studio ident inspired by Studio Finity's curtain reveal.
 * Runs once on initial mount (0.8s–1.4s), never delays reduced-motion users,
 * and fails open if animations cannot execute.
 */
export function Preloader({ onRevealStart, onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const ruleRef = useRef<HTMLDivElement | null>(null);
  const taglineRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [done, setDone] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      onRevealStart();
      onComplete();
      return;
    }

    // Fail-open safeguard so content is never trapped behind the ident
    const failSafe = window.setTimeout(() => {
      onRevealStart();
      onComplete();
      setDone(true);
    }, 2400);

    return () => window.clearTimeout(failSafe);
  }, [reducedMotion, onRevealStart, onComplete]);

  useGSAP(
    () => {
      if (reducedMotion || done || !containerRef.current) return;

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      tl.fromTo(
        logoRef.current,
        { opacity: 0, scale: 1.18, filter: 'blur(6px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 0.45 },
        0.05,
      )
        .fromTo(
          wordmarkRef.current,
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.48, ease: 'power4.out' },
          0.18,
        )
        .fromTo(
          ruleRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.45, ease: 'power2.out' },
          0.3,
        )
        .fromTo(taglineRef.current, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, 0.38)
        .to(
          [logoRef.current, wordmarkRef.current, ruleRef.current, taglineRef.current],
          {
            y: -16,
            opacity: 0,
            duration: 0.32,
            stagger: 0.03,
            ease: 'power2.in',
          },
          0.92,
        )
        .call(
          () => {
            onRevealStart();
          },
          [],
          1.12,
        )
        .to(
          containerRef.current,
          {
            clipPath: 'inset(0 0 100% 0)',
            opacity: 0,
            duration: 0.56,
            ease: 'power4.inOut',
            onComplete: () => {
              setDone(true);
              onComplete();
            },
          },
          1.12,
        );
    },
    { scope: containerRef, dependencies: [reducedMotion] },
  );

  if (done) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070709] px-6 select-none"
      style={{ clipPath: 'inset(0 0 0% 0)' }}
    >
      <div className="flex flex-col items-center gap-5">
        <div ref={logoRef} className="h-16 sm:h-20 w-auto flex items-center justify-center">
          <AureonLogo className="h-full w-auto" decorative />
        </div>

        <div className="overflow-hidden">
          <div
            ref={wordmarkRef}
            className="font-display text-2xl sm:text-3xl tracking-[0.18em] uppercase text-[#F4F4F6]"
          >
            Aureon Visuals
          </div>
        </div>

        <div
          ref={ruleRef}
          className="h-px w-24 origin-center bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
        />

        <div ref={taglineRef} className="font-meta text-[11px] tracking-[0.22em] text-[#A1A4B0]">
          Where Precision Meets Prestige
        </div>
      </div>
    </div>
  );
}
