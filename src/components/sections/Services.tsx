import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../../lib/gsap';
import { STUDIO_SERVICES } from '../../data/services';
import { useSmoothScroll } from '../motion/SmoothScroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Services() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !sectionRef.current) return;
      const rows = sectionRef.current.querySelectorAll('.service-row');
      rows.forEach((row) => {
        gsap.fromTo(
          row,
          { y: 34, opacity: 0.15, filter: 'blur(10px)' },
          {
            y: 0,
            opacity: 1,
            filter: 'blur(0px)',
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 86%',
              once: true,
            },
          },
        );
      });
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="relative bg-[#0D0E12] py-[var(--section-space)] border-t border-[var(--border-subtle)]"
    >
      <div className="aureon-container">
        {/* Header Row directly mirroring Studio Finity's OUR SERVICES */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <h2 id="services-heading" className="editorial-section-title m-0">
            Our Services
          </h2>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#contact', -24);
            }}
            className="editorial-link text-sm font-medium text-[#F4F4F6] self-start sm:self-end"
          >
            <span>Start a project</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Pure 3-Column Architectural Rows */}
        <ul className="list-none m-0 p-0 border-t border-[var(--border-subtle)]">
          {STUDIO_SERVICES.map((service) => {
            const isOpen = activeId === service.id;
            const isHighlighted = isOpen || hoveredId === service.id;
            const panelId = `service-detail-${service.id}`;

            return (
              <li
                key={service.id}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="service-row border-b border-[var(--border-subtle)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setActiveId(isOpen ? null : service.id)}
                  className="grid w-full grid-cols-1 md:grid-cols-12 items-start gap-4 md:gap-8 py-8 sm:py-11 text-left group"
                >
                  {/* Column 1: Index */}
                  <span
                    className={`md:col-span-2 font-sans text-xs font-medium tracking-[-0.02em] pt-2 transition-colors duration-300 ${
                      isHighlighted ? 'text-[#D4AF37]' : 'text-[#707380]'
                    }`}
                  >
                    {service.index}
                  </span>

                  {/* Column 2: Monumental Service Title */}
                  <span
                    className={`md:col-span-5 font-display text-[clamp(1.75rem,2.75vw,2.75rem)] leading-[0.95] uppercase tracking-[-0.015em] transition-colors duration-300 ${
                      isHighlighted ? 'text-[#F3DF9B]' : 'text-[#F4F4F6]'
                    }`}
                  >
                    {service.title}
                  </span>

                  {/* Column 3: Concise Description + Subtle Dark Graphite Tags */}
                  <span className="md:col-span-5 flex flex-col gap-4">
                    <span className="text-sm sm:text-[17px] text-[#A1A4B0] leading-[1.35]">
                      {service.summary}
                    </span>
                    <span className="flex flex-wrap gap-2">
                      {service.deliverables.map((d) => (
                        <span
                          key={d}
                          className="rounded-[5px] bg-[#1D1F27] px-2.5 py-1 text-[13px] font-medium text-[#F4F4F6]/90"
                        >
                          {d}
                        </span>
                      ))}
                    </span>
                  </span>
                </button>

                {/* Smooth Inline Detail Reveal */}
                <div id={panelId} className="accordion-panel" data-open={isOpen}>
                  <div className="accordion-inner">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-8 pt-1">
                      <div className="md:col-start-8 md:col-span-5 flex flex-col gap-1 border-t border-[var(--border-subtle)] pt-4">
                        <span className="font-meta text-[11px] text-[#D4AF37]">
                          {service.formatNote}
                        </span>
                        <span className="text-xs sm:text-sm text-[#A1A4B0]">
                          {service.focusLine}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
