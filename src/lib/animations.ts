export const ANIMATION_TOKENS = {
  duration: {
    micro: 0.2,
    hover: 0.35,
    textReveal: 0.9,
    mediaReveal: 1.15,
    majorTransition: 1.0,
    preloaderExit: 0.65,
  },
  ease: {
    small: 'power2.out',
    entrance: 'power3.out',
    cinematic: 'power4.out',
    curtain: 'power4.inOut',
  },
  stagger: {
    lines: 0.1,
    words: 0.04,
    items: 0.08,
  },
  breakpoints: {
    desktop: '(min-width: 1024px)',
    tablet: '(min-width: 768px) and (max-width: 1023px)',
    mobile: '(max-width: 767px)',
    reduced: '(prefers-reduced-motion: reduce)',
    finePointer: '(pointer: fine) and (hover: hover)',
  },
} as const;
