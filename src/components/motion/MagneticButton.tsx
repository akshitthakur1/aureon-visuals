import { useRef, type ReactNode } from 'react';
import { gsap } from '../../lib/gsap';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Restrained desktop magnetic pull (6–10px) disabled on touch & reduced motion.
 */
export function MagneticButton({
  children,
  strength = 8,
  className = 'inline-block',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isFinePointer = useMediaQuery('(pointer: fine) and (hover: hover)');
  const reducedMotion = useReducedMotion();
  const active = isFinePointer && !reducedMotion;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(ref.current, {
      x: relX * strength * 2,
      y: relY * strength * 2,
      duration: 0.35,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'power3.out',
    });
  };

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}
