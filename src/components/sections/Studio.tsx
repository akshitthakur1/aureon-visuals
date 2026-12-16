import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../../lib/gsap';
import { Marquee } from '../motion/Marquee';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Studio() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const statementRef = useRef<HTMLHeadingElement | null>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !statementRef.current) return;

      const split = SplitText.create(statementRef.current, { type: 'words' });

      gsap.fromTo(
        split.words,
        { color: '#5E616E', filter: 'blur(3px)' },
        {
          color: '#F4F4F6',
          filter: 'blur(0px)',
          stagger: 0.045,
          ease: 'none',
          scrollTrigger: {
            trigger: statementRef.current,
            start: 'top 84%',
            end: 'top 36%',
            scrub: 0.35,
          },
        },
      );

      return () => {
        split.revert();
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="studio"
      ref={sectionRef}
      aria-labelledby="studio-heading"
      className="relative bg-[#0D0E12] pt-[clamp(88px,12vw,168px)] pb-0"
    >
      <div className="aureon-container flex flex-col items-center text-center">
        <h2 id="studio-heading" ref={statementRef} className="editorial-statement max-w-[19ch] m-0">
          Good editing is knowing what to keep, and making{' '}
          <span className="text-[#F3DF9B]">every moment count.</span>
        </h2>

        <p className="mt-8 sm:mt-10 max-w-[54ch] text-sm sm:text-base text-[#A1A4B0] leading-relaxed m-0">
          Aureon Visuals is an independent creative studio transforming raw footage into compelling
          visual experiences through precise editing, motion design and cinematic storytelling.
          Working globally with creators and brands.
        </p>
      </div>

      <div className="mt-16 sm:mt-24">
        <Marquee />
      </div>
    </section>
  );
}
