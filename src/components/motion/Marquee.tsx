import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const MARQUEE_ITEMS = ['EDITING', 'MOTION DESIGN', 'STORYTELLING', 'POST-PRODUCTION'];

export function Marquee() {
  const [paused, setPaused] = useState(false);
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={`marquee-shell relative border-y border-[var(--border-subtle)] bg-[#0D0E12]/70 py-4 sm:py-5 ${
        paused || reducedMotion ? 'marquee-paused' : ''
      }`}
    >
      <div className="aureon-container flex items-center gap-4">
        <div
          className="flex-1 min-w-0 overflow-hidden"
          aria-label="Core studio disciplines"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 4%, black 94%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 4%, black 94%, transparent 100%)',
          }}
        >
          <div className="marquee-track items-center gap-8 sm:gap-12">
            {[0, 1, 2, 3].map((copyIdx) => (
              <div
                key={copyIdx}
                aria-hidden={copyIdx > 0}
                className="flex items-center gap-8 sm:gap-12 shrink-0"
              >
                {MARQUEE_ITEMS.map((item) => (
                  <span key={`${copyIdx}-${item}`} className="flex items-center gap-8 sm:gap-12">
                    <span className="font-mono text-xs sm:text-[13px] tracking-[0.22em] text-[#A1A4B0]">
                      {item}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-[#D4AF37]/70" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          aria-label={paused ? 'Resume discipline marquee' : 'Pause discipline marquee'}
          className="shrink-0 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[#070709] text-[#A1A4B0] hover:border-[var(--border-gold)] hover:text-[#F3DF9B] transition-colors"
        >
          {paused || reducedMotion ? <Play size={13} /> : <Pause size={13} />}
        </button>
      </div>
    </div>
  );
}
