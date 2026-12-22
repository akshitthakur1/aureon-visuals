import { lazy, Suspense, useRef } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { gsap, SplitText, useGSAP } from '../../lib/gsap';
import { AureonLogo } from '../brand/AureonLogo';
import { GoogleDriveIcon } from '../brand/GoogleDriveIcon';
import { useSmoothScroll } from '../motion/SmoothScroll';
import { DRIVE_VAULT_URL } from '../../data/projects';
import { STUDIO_CONTACT } from '../../lib/utils';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const FooterOrb = lazy(() => import('./FooterOrb').then((mod) => ({ default: mod.FooterOrb })));

const FOOTER_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'showreel', label: 'Featured' },
  { id: 'studio', label: 'Studio' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const { scrollTo } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !footerRef.current || !wordmarkRef.current) return;

      const split = SplitText.create(wordmarkRef.current, {
        type: 'chars',
        mask: 'chars',
      });

      gsap.from(split.chars, {
        yPercent: 105,
        duration: 0.85,
        stagger: 0.025,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: wordmarkRef.current,
          start: 'top 92%',
          once: true,
        },
      });

      return () => {
        split.revert();
      };
    },
    { scope: footerRef, dependencies: [reducedMotion] },
  );

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#070709] border-t border-[var(--border-subtle)] pt-16 sm:pt-24 pb-20 sm:pb-20 overflow-hidden"
    >
      <div className="aureon-container">
        {/* Studio Finity-inspired 2-column sculptural composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-14 sm:pb-20">
          <div className="lg:col-span-7 flex flex-col gap-7">
            <div className="flex items-center gap-3">
              <AureonLogo className="h-10 w-auto" />
              <span className="font-meta text-xs text-[#D4AF37]">{STUDIO_CONTACT.tagline}</span>
            </div>

            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap gap-x-7 gap-y-3 list-none m-0 p-0">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo(`#${item.id}`, -24);
                      }}
                      className="editorial-link text-sm text-[#A1A4B0] py-1"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-1 text-xs text-[#707380]">
              <a
                href={DRIVE_VAULT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F3DF9B] hover:text-[#D4AF37] transition-colors"
              >
                <GoogleDriveIcon className="w-3.5 h-3.5" />
                <span>Full Portfolio</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="hover:text-[#F3DF9B] transition-colors"
              >
                {STUDIO_CONTACT.email}
              </a>
              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F3DF9B] transition-colors"
              >
                <span>Instagram ({STUDIO_CONTACT.instagramHandle})</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
              <span>{STUDIO_CONTACT.team}</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-between lg:justify-end gap-6">
            <Suspense
              fallback={
                <div className="h-48 w-48 sm:h-64 sm:w-64 lg:h-72 lg:w-72" aria-hidden="true" />
              }
            >
              <FooterOrb />
            </Suspense>

            <button
              type="button"
              onClick={() => scrollTo(0)}
              aria-label="Back to top"
              className="group flex flex-col items-center gap-2 text-[#A1A4B0] hover:text-[#F3DF9B] transition-colors min-h-[44px] min-w-[44px] justify-center"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-medium)] group-hover:border-[#D4AF37] group-hover:-translate-y-1 transition-all duration-300">
                <ArrowUp size={16} />
              </span>
              <span className="font-meta text-[10px]">Top</span>
            </button>
          </div>
        </div>

        {/* Monumental Full-Width Brand Wordmark */}
        <div className="border-t border-[var(--border-subtle)] pt-8 pb-6">
          <div
            ref={wordmarkRef}
            className="font-display text-[clamp(2.4rem,10.8vw,10.25rem)] leading-[0.88] tracking-[-0.025em] uppercase text-[#F4F4F6] select-none whitespace-nowrap"
          >
            Aureon <span className="text-[#D4AF37]">Visuals</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-[11px] font-meta text-[#707380]">
          <span>© {new Date().getFullYear()} Aureon Visuals</span>
          <span>
            {STUDIO_CONTACT.team} · {STUDIO_CONTACT.availability}
          </span>
        </div>
      </div>
    </footer>
  );
}
