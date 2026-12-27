import { useState, type ReactNode } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface SoftwareItem {
  id: string;
  name: string;
  icon: ReactNode;
}

function AfterEffectsBadge() {
  return (
    <svg
      className="h-7 w-7 sm:h-8 sm:w-8 shrink-0"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="25"
        height="25"
        rx="5"
        fill="rgba(212, 175, 55, 0.07)"
        stroke="currentColor"
        strokeOpacity="0.48"
        strokeWidth="1.25"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.1 18.2L9.15 9.8H10.85L13.9 18.2H12.15L11.5 16.25H8.5L7.85 18.2H6.1ZM8.95 14.85H11.05L10.0 11.7L8.95 14.85Z"
        fill="currentColor"
      />
      <path
        d="M15.3 15.05H20.85C20.85 13.2 19.68 12.0 18.02 12.0C16.32 12.0 15.1 13.3 15.1 15.05C15.1 16.92 16.32 18.12 18.15 18.12C19.25 18.12 20.02 17.72 20.48 17.1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DaVinciResolveBadge() {
  return (
    <svg
      className="h-7 w-7 sm:h-8 sm:w-8 shrink-0"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="14"
        cy="14"
        r="12.5"
        fill="rgba(212, 175, 55, 0.07)"
        stroke="currentColor"
        strokeOpacity="0.48"
        strokeWidth="1.25"
      />
      <circle cx="14" cy="9.9" r="3.4" fill="currentColor" fillOpacity="0.95" />
      <circle cx="10.45" cy="16.1" r="3.4" fill="currentColor" fillOpacity="0.6" />
      <circle cx="17.55" cy="16.1" r="3.4" fill="currentColor" fillOpacity="0.78" />
    </svg>
  );
}

function PremiereProBadge() {
  return (
    <svg
      className="h-7 w-7 sm:h-8 sm:w-8 shrink-0"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="25"
        height="25"
        rx="5"
        fill="rgba(212, 175, 55, 0.07)"
        stroke="currentColor"
        strokeOpacity="0.48"
        strokeWidth="1.25"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.6 9.8H11.2C13.05 9.8 14.25 10.85 14.25 12.55C14.25 14.25 13.05 15.3 11.2 15.3H9.3V18.2H7.6V9.8ZM9.3 11.2V13.9H11.05C12.0 13.9 12.55 13.38 12.55 12.55C12.55 11.72 12.0 11.2 11.05 11.2H9.3Z"
        fill="currentColor"
      />
      <path
        d="M15.9 12.1H17.5V13.25C17.85 12.45 18.55 11.95 19.6 11.95C19.85 11.95 20.1 11.98 20.25 12.03V13.6C20.02 13.54 19.75 13.5 19.45 13.5C18.25 13.5 17.6 14.28 17.6 15.6V18.2H15.9V12.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TopazVideoBadge() {
  return (
    <svg
      className="h-7 w-7 sm:h-8 sm:w-8 shrink-0"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="25"
        height="25"
        rx="5"
        fill="rgba(212, 175, 55, 0.07)"
        stroke="currentColor"
        strokeOpacity="0.48"
        strokeWidth="1.25"
      />
      <path
        d="M14 6.2L21.8 14L14 21.8L6.2 14L14 6.2Z"
        stroke="currentColor"
        strokeOpacity="0.72"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M14 9.6C14.25 12.1 15.9 13.75 18.4 14C15.9 14.25 14.25 15.9 14 18.4C13.75 15.9 12.1 14.25 9.6 14C12.1 13.75 13.75 12.1 14 9.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

function DolbyAtmosBadge() {
  return (
    <svg
      className="h-7 w-9 sm:h-8 sm:w-10 shrink-0"
      viewBox="0 0 36 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="3"
        width="33"
        height="22"
        rx="4"
        fill="rgba(212, 175, 55, 0.07)"
        stroke="currentColor"
        strokeOpacity="0.48"
        strokeWidth="1.25"
      />
      <path
        d="M6.5 8.5H11C14.04 8.5 16.5 10.96 16.5 14C16.5 17.04 14.04 19.5 11 19.5H6.5V8.5Z"
        fill="currentColor"
      />
      <path
        d="M29.5 8.5H25C21.96 8.5 19.5 10.96 19.5 14C19.5 17.04 21.96 19.5 25 19.5H29.5V8.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

const SOFTWARE_ITEMS: SoftwareItem[] = [
  { id: 'after-effects', name: 'After Effects', icon: <AfterEffectsBadge /> },
  { id: 'davinci-resolve', name: 'DaVinci Resolve', icon: <DaVinciResolveBadge /> },
  { id: 'premiere-pro', name: 'Premiere Pro', icon: <PremiereProBadge /> },
  { id: 'topaz-video-ai', name: 'Topaz Video AI', icon: <TopazVideoBadge /> },
  { id: 'dolby-atmos', name: 'Dolby Atmos', icon: <DolbyAtmosBadge /> },
];

function SoftwareBadgeContent({ item }: { item: SoftwareItem }) {
  return (
    <span className="group/item inline-flex items-center gap-3 sm:gap-3.5 text-[#D4AF37]/85 transition-colors duration-300 hover:text-[#F3DF9B]">
      <span className="flex items-center justify-center transition-transform duration-300 group-hover/item:scale-105">
        {item.icon}
      </span>
      <span className="font-mono text-xs sm:text-[13px] font-medium uppercase tracking-[0.2em] whitespace-nowrap text-[#F4F4F6]/85 transition-colors duration-300 group-hover/item:text-[#F3DF9B]">
        {item.name}
      </span>
    </span>
  );
}

function SoftwareDivider() {
  return (
    <span
      aria-hidden="true"
      className="h-1.5 w-1.5 rotate-45 border border-[#D4AF37]/50 bg-[#D4AF37]/20 shrink-0"
    />
  );
}

export function SoftwareMarquee() {
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  if (reducedMotion) {
    return (
      <section
        aria-label="Post-production software suite"
        className="relative w-full overflow-x-clip border-t border-[var(--border-subtle)] bg-[#0A0B0E] py-6 sm:py-7"
      >
        <div className="aureon-container">
          <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-x-6 gap-y-4 p-0 sm:gap-x-8 xl:gap-x-4 2xl:gap-x-9">
            {SOFTWARE_ITEMS.map((item, idx) => (
              <li key={item.id} className="inline-flex items-center gap-4 2xl:gap-9">
                <SoftwareBadgeContent item={item} />
                {idx < SOFTWARE_ITEMS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden xl:inline-block h-1.5 w-1.5 rotate-45 border border-[#D4AF37]/50 bg-[#D4AF37]/20 shrink-0"
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Post-production software suite"
      className={`marquee-shell relative w-full overflow-hidden overflow-x-clip border-t border-[var(--border-subtle)] bg-[#0A0B0E] py-5 sm:py-7 ${
        hovered ? 'marquee-paused' : ''
      }`}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setHovered(false);
      }}
      onPointerCancel={() => setHovered(false)}
    >
      <div
        className="w-full overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
        }}
      >
        {/* Zero gap on marquee-track ensures translate3d(-50%, 0, 0) loops with zero seam/jump */}
        <div className="marquee-track items-center" style={{ animationDuration: '44s' }}>
          {[0, 1].map((halfIdx) => (
            <div key={halfIdx} aria-hidden={halfIdx > 0} className="flex shrink-0 items-center">
              {[0, 1].map((copyIdx) => (
                <div
                  key={`${halfIdx}-${copyIdx}`}
                  aria-hidden={halfIdx > 0 || copyIdx > 0}
                  className="flex shrink-0 items-center"
                >
                  {SOFTWARE_ITEMS.map((item) => (
                    <div
                      key={`${halfIdx}-${copyIdx}-${item.id}`}
                      className="flex shrink-0 items-center gap-6 sm:gap-9 lg:gap-11 pr-6 sm:pr-9 lg:pr-11"
                    >
                      <SoftwareBadgeContent item={item} />
                      <SoftwareDivider />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
