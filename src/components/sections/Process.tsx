import { useRef } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { PROCESS_STEPS } from '../../data/process';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Process() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        if (lineRef.current) {
          gsap.fromTo(
            lineRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 65%',
                end: 'bottom 75%',
                scrub: true,
              },
            },
          );
        }
      });

      const items = sectionRef.current.querySelectorAll('.process-step');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { y: 24, opacity: 0.2 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 80%',
              once: true,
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
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="relative bg-[#070709] py-[var(--section-space)] border-t border-[var(--border-subtle)]"
    >
      <div className="aureon-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <h2 id="process-heading" className="editorial-section-title m-0">
              How We
              <br />
              Craft
            </h2>
            <p className="mt-6 text-sm sm:text-base text-[#A1A4B0] max-w-[38ch] m-0">
              A focused four-stage post-production workflow designed for clarity, creative
              alignment, and cinematic precision.
            </p>

            {/* Minimal Progress Rail */}
            <div className="mt-8 hidden lg:flex items-center gap-4">
              <div className="relative h-24 w-px bg-[var(--border-subtle)] overflow-hidden">
                <div ref={lineRef} className="h-full w-full origin-top bg-[#D4AF37]" />
              </div>
              <span className="font-meta text-[11px] text-[#707380]">01 Discover → 04 Refine</span>
            </div>
          </div>

          {/* Four Sequential Stages */}
          <ol className="lg:col-span-7 list-none m-0 p-0 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="process-step py-9 sm:py-12">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline">
                  <span className="sm:col-span-2 font-meta text-xs text-[#D4AF37]">
                    {step.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-[-0.015em] text-[#F4F4F6] m-0">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-base text-[#F4F4F6]/85 m-0 max-w-[46ch]">
                      {step.description}
                    </p>
                    <p className="mt-2 font-meta text-[11px] text-[#707380] m-0">{step.emphasis}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
