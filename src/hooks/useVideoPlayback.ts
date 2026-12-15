import { useEffect, useRef } from 'react';

/**
 * Automatically pauses an HTML5 video element when it leaves the viewport,
 * and optionally plays muted previews when visible/hovered.
 */
export function useVideoPlayback(active: boolean) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && !el.paused) {
            el.pause();
          }
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (active) {
      el.play().catch(() => {
        // Ignore browser autoplay rejection when unmuted or restricted
      });
    } else if (!el.paused) {
      el.pause();
    }
  }, [active]);

  return videoRef;
}
