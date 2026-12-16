import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '../../lib/gsap';
import { DRIVE_VAULT_URL } from '../../data/projects';
import { GoogleDriveIcon } from '../brand/GoogleDriveIcon';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface PortfolioDriveCtaProps {
  variant?: 'hero' | 'editorial';
  label?: string;
  className?: string;
}

/**
 * GSAP-choreographed Google Drive Full Portfolio CTA.
 * Features fine-pointer magnetic pull, directional gold mask fill,
 * platinum-to-obsidian color transition, and diagonal arrow replacement.
 */
export function PortfolioDriveCta({
  variant = 'hero',
  label = 'View Full Portfolio',
  className = '',
}: PortfolioDriveCtaProps) {
  const anchorRef = useRef<HTMLAnchorElement | null>(null);
  const fillRef = useRef<HTMLSpanElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);
  const arrowOutRef = useRef<HTMLSpanElement | null>(null);
  const arrowInRef = useRef<HTMLSpanElement | null>(null);

  const isFineHover = useMediaQuery('(pointer: fine) and (hover: hover)');
  const reducedMotion = useReducedMotion();
  const interactive = isFineHover && !reducedMotion;

  const isEditorial = variant === 'editorial';

  const handleMouseEnter = () => {
    if (!interactive) return;

    gsap.killTweensOf([fillRef.current, textRef.current, arrowOutRef.current, arrowInRef.current]);

    if (fillRef.current) {
      gsap.to(fillRef.current, {
        scaleX: 1,
        duration: 0.45,
        ease: 'power3.out',
      });
    }

    if (textRef.current) {
      gsap.to(textRef.current, {
        x: 3,
        duration: 0.4,
        ease: 'power3.out',
      });
    }

    if (arrowOutRef.current && arrowInRef.current) {
      gsap.to(arrowOutRef.current, {
        x: 14,
        y: -14,
        opacity: 0,
        duration: 0.35,
        ease: 'power3.out',
      });
      gsap.fromTo(
        arrowInRef.current,
        { x: -14, y: 14, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.42,
          delay: 0.06,
          ease: 'power4.out',
        },
      );
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!interactive || !anchorRef.current) return;
    const rect = anchorRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(anchorRef.current, {
      x: relX * 12,
      y: relY * 10,
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (!anchorRef.current) return;

    gsap.to(anchorRef.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'power3.out',
    });

    if (!interactive) return;

    if (fillRef.current) {
      gsap.to(fillRef.current, {
        scaleX: 0,
        duration: 0.42,
        ease: 'power3.out',
      });
    }

    if (textRef.current) {
      gsap.to(textRef.current, {
        x: 0,
        duration: 0.38,
        ease: 'power3.out',
      });
    }

    if (arrowOutRef.current && arrowInRef.current) {
      gsap.to(arrowInRef.current, {
        x: -14,
        y: 14,
        opacity: 0,
        duration: 0.25,
        ease: 'power2.out',
      });
      gsap.to(arrowOutRef.current, {
        x: 0,
        y: 0,
        opacity: 1,
        duration: 0.4,
        ease: 'power3.out',
      });
    }
  };

  return (
    <a
      ref={anchorRef}
      href={DRIVE_VAULT_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} on Google Drive (opens in a new tab)`}
      data-cursor="view"
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-[#D4AF37] transition-colors duration-300 min-h-[44px] whitespace-nowrap select-none hover:text-[#070709] focus-visible:text-[#070709] ${
        isEditorial
          ? 'max-md:bg-[#D4AF37] max-md:text-[#070709] md:bg-[#070709] md:text-[#F4F4F6] px-7 sm:px-9 py-4 sm:py-[18px] text-xs sm:text-sm font-medium uppercase tracking-[0.12em]'
          : 'max-md:bg-[#D4AF37]/16 bg-[#070709] text-[#F4F4F6] px-5 sm:px-6 py-3 text-xs font-medium uppercase tracking-[0.1em]'
      } ${className}`}
    >
      {/* GSAP directional fill mask */}
      <span
        ref={fillRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 origin-left bg-[#D4AF37] scale-x-0 group-focus-visible:scale-x-100"
      />

      <span className="relative z-10 flex items-center gap-2.5">
        <GoogleDriveIcon
          className={`shrink-0 transition-colors duration-300 group-hover:text-[#070709] group-focus-visible:text-[#070709] ${
            isEditorial
              ? 'max-md:text-[#070709] md:text-[#D4AF37] w-[18px] h-[18px]'
              : 'text-[#D4AF37] w-4 h-4'
          }`}
        />
        <span ref={textRef} className="inline-block">
          {label}
        </span>
      </span>

      <span
        aria-hidden="true"
        className="relative z-10 inline-flex h-4 w-4 items-center justify-center overflow-hidden"
      >
        <span ref={arrowOutRef} className="inline-flex items-center justify-center">
          <ArrowUpRight size={isEditorial ? 16 : 14} />
        </span>
        <span
          ref={arrowInRef}
          className="absolute inset-0 inline-flex items-center justify-center opacity-0"
        >
          <ArrowUpRight size={isEditorial ? 16 : 14} />
        </span>
      </span>
    </a>
  );
}
