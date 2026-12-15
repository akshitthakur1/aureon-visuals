import { useEffect, useRef, useState } from 'react';
import { gsap } from '../../lib/gsap';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type CursorMode = 'default' | 'view' | 'play' | 'drag' | 'link';

const MODE_LABELS: Record<Exclude<CursorMode, 'default' | 'link'>, string> = {
  view: 'VIEW',
  play: 'PLAY',
  drag: 'DRAG',
};

function resolveModeFromTarget(target: Element | null): { mode: CursorMode; hide: boolean } {
  if (!target) return { mode: 'default', hide: false };
  if (target.closest('input, textarea, select, iframe')) {
    return { mode: 'default', hide: true };
  }
  const cursorTarget = target.closest<HTMLElement>('[data-cursor]');
  const nextMode = (cursorTarget?.dataset.cursor as CursorMode | undefined) ?? null;
  if (nextMode) return { mode: nextMode, hide: false };
  if (target.closest('a, button, [role="button"]')) return { mode: 'link', hide: false };
  return { mode: 'default', hide: false };
}

export function CustomCursor() {
  const isFinePointer = useMediaQuery('(pointer: fine) and (hover: hover)');
  const reducedMotion = useReducedMotion();
  const enabled = isFinePointer && !reducedMotion;

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    document.body.classList.add('has-custom-cursor');
    const cursorEl = cursorRef.current;
    if (!cursorEl) return;

    const xTo = gsap.quickTo(cursorEl, 'x', { duration: 0.2, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursorEl, 'y', { duration: 0.2, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      lastPosRef.current = { x: e.clientX, y: e.clientY };
      xTo(e.clientX);
      yTo(e.clientY);

      const resolved = resolveModeFromTarget(e.target as Element | null);
      if (resolved.hide) {
        setVisible(false);
        return;
      }
      setVisible(true);
      setMode(resolved.mode);
    };

    let scrollRaf = 0;
    const onScroll = () => {
      if (scrollRaf || !lastPosRef.current) return;
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0;
        const pos = lastPosRef.current;
        if (!pos) return;
        const el = document.elementFromPoint(pos.x, pos.y);
        const resolved = resolveModeFromTarget(el);
        setMode(resolved.mode);
        if (resolved.hide) setVisible(false);
      });
    };

    const onLeave = () => {
      lastPosRef.current = null;
      setVisible(false);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const hasLabel = mode === 'view' || mode === 'play' || mode === 'drag';
  const isLink = mode === 'link';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[95] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        className="flex items-center justify-center rounded-full transition-all duration-300 ease-out"
        style={{
          width: hasLabel ? 56 : isLink ? 24 : 10,
          height: hasLabel ? 56 : isLink ? 24 : 10,
          backgroundColor: hasLabel
            ? 'rgba(212, 175, 55, 0.94)'
            : isLink
              ? 'rgba(212, 175, 55, 0.16)'
              : '#D4AF37',
          border: isLink ? '1px solid rgba(212, 175, 55, 0.7)' : 'none',
          color: '#070709',
        }}
      >
        {hasLabel && (
          <span className="font-mono text-[10px] font-medium tracking-[0.12em]">
            {MODE_LABELS[mode]}
          </span>
        )}
      </div>
    </div>
  );
}
