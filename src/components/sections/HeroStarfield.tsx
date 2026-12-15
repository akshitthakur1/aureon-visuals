import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface HeroStarfieldProps {
  /** Normalized scroll progress 0..1 across hero stage */
  progressRef: React.MutableRefObject<number>;
}

interface Star {
  baseAngle: number;
  baseRadius: number;
  armBias: number;
  speed: number;
  size: number;
  gold: boolean;
  alpha: number;
}

/**
 * Luminous obsidian & champagne-gold particle constellation & scroll vortex
 * directly inspired by Studio Finity's hero <sf-home-particles> stage.
 * Pauses animation loop completely when offscreen.
 */
export function HeroStarfield({ progressRef }: HeroStarfieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;

    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };
    const isSmallScreen = window.innerWidth < 768;
    const count = isSmallScreen ? 190 : 420;

    const stars: Star[] = Array.from({ length: count }, (_, i) => {
      const rand1 = ((i * 9301 + 49297) % 233280) / 233280;
      const rand2 = ((i * 7919 + 12347) % 233280) / 233280;
      const rand3 = ((i * 4517 + 29173) % 233280) / 233280;

      // Concentrate ~60% of particles into an expressive 4-arm star-burst & sweeping orbital ring
      const armIndex = i % 4;
      const inBurst = i % 5 !== 0;
      const burstAngle = armIndex * (Math.PI / 2) + (rand1 - 0.5) * 0.28;

      return {
        baseAngle: inBurst ? burstAngle : rand1 * Math.PI * 2,
        baseRadius: inBurst ? 0.04 + Math.pow(rand2, 1.35) * 0.52 : 0.14 + rand2 * 0.78,
        armBias: inBurst ? 1 : 0,
        speed: 0.00022 + (1 - rand2) * 0.00065,
        size: rand3 > 0.88 ? 2.1 : rand3 > 0.5 ? 1.35 : 0.85,
        gold: i % 3 === 0,
        alpha: inBurst ? 0.35 + rand3 * 0.65 : 0.18 + rand3 * 0.45,
      };
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.4);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      if (!isVisible && !reducedMotion) {
        rafId = 0;
        return;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      const p = progressRef.current;
      const maxDim = Math.max(width, height);

      // Anchor constellation slightly asymmetric below-right on mount, converging to center on scroll
      const isNarrow = width < 768;
      const anchorX = width * ((isNarrow ? 0.56 : 0.64) - p * 0.14 + (pointer.x - 0.5) * 0.045);
      const anchorY = height * ((isNarrow ? 0.66 : 0.62) - p * 0.12 + (pointer.y - 0.5) * 0.045);

      ctx.clearRect(0, 0, width, height);

      // Luminous core glow expanding on scroll vortex
      const glowRadius = maxDim * (0.28 + p * 0.34);
      const glow = ctx.createRadialGradient(anchorX, anchorY, 0, anchorX, anchorY, glowRadius);
      glow.addColorStop(0, `rgba(243, 223, 155, ${(isNarrow ? 0.09 : 0.14) + p * 0.24})`);
      glow.addColorStop(0.28, `rgba(212, 175, 55, ${(isNarrow ? 0.06 : 0.09) + p * 0.12})`);
      glow.addColorStop(0.65, `rgba(244, 244, 246, ${0.02 + p * 0.04})`);
      glow.addColorStop(1, 'rgba(7, 7, 9, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Sweeping orbital arc
      ctx.beginPath();
      ctx.ellipse(
        anchorX,
        anchorY,
        maxDim * (0.24 + p * 0.08),
        maxDim * (0.09 + p * 0.12),
        -0.38 + p * 0.35,
        0,
        Math.PI * 2,
      );
      ctx.strokeStyle = `rgba(243, 223, 155, ${0.11 + p * 0.09})`;
      ctx.lineWidth = 0.85;
      ctx.stroke();

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!reducedMotion) {
          s.baseAngle += s.speed * (1 + p * 8.5);
        }

        // Transition smoothly from asymmetric star-burst to full circular vortex on scroll
        const swirlAngle = s.baseAngle + p * (1.8 + (1 - s.baseRadius) * 2.4);
        const radius = s.baseRadius * maxDim * (0.68 - p * 0.08);
        const tilt = s.armBias && p < 0.5 ? 0.86 : 0.94;
        const x = anchorX + Math.cos(swirlAngle) * radius;
        const y = anchorY + Math.sin(swirlAngle) * radius * tilt;

        const trail = p * 0.11;
        if (trail > 0.01 && !reducedMotion) {
          const xPrev = anchorX + Math.cos(swirlAngle - trail) * radius;
          const yPrev = anchorY + Math.sin(swirlAngle - trail) * radius * tilt;
          ctx.beginPath();
          ctx.moveTo(xPrev, yPrev);
          ctx.lineTo(x, y);
          ctx.strokeStyle = s.gold
            ? `rgba(243, 223, 155, ${Math.min(1, s.alpha * (0.65 + p * 0.35))})`
            : `rgba(244, 244, 246, ${Math.min(1, s.alpha * (0.55 + p * 0.45))})`;
          ctx.lineWidth = s.size * (0.9 + p * 0.5);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(x, y, s.size, 0, Math.PI * 2);
          ctx.fillStyle = s.gold
            ? `rgba(243, 223, 155, ${s.alpha})`
            : `rgba(244, 244, 246, ${s.alpha * 0.85})`;
          ctx.fill();
        }
      }

      if (!reducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId && !reducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.targetX = e.clientX / Math.max(1, window.innerWidth);
      pointer.targetY = e.clientY / Math.max(1, window.innerHeight);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
      },
      { threshold: 0.02 },
    );
    observer.observe(canvas);

    if (reducedMotion) {
      drawFrame();
    } else {
      startLoop();
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      observer.disconnect();
    };
  }, [progressRef, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
