import { useEffect, useRef } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { gsap } from '../../lib/gsap';
import { AureonLogo } from '../brand/AureonLogo';
import { GoogleDriveIcon } from '../brand/GoogleDriveIcon';
import { useSmoothScroll } from '../motion/SmoothScroll';
import { DRIVE_VAULT_URL } from '../../data/projects';
import { STUDIO_CONTACT } from '../../lib/utils';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  returnFocusTo: React.RefObject<HTMLButtonElement | null>;
}

interface MobileLinkItem {
  num: string;
  label: string;
  id?: string;
  externalUrl?: string;
  note?: string;
}

const MOBILE_LINKS: MobileLinkItem[] = [
  { id: 'work', num: '01', label: 'Work' },
  { id: 'studio', num: '02', label: 'Studio' },
  { id: 'services', num: '03', label: 'Services' },
  {
    externalUrl: DRIVE_VAULT_URL,
    num: '04',
    label: 'Full Portfolio',
    note: 'Google Drive',
  },
  { id: 'contact', num: '05', label: 'Contact' },
];

export function MobileMenu({ open, onClose, returnFocusTo }: MobileMenuProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const { scrollTo, lockScroll, unlockScroll } = useSmoothScroll();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const focusTargetToRestore = returnFocusTo.current;
    lockScroll();
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);

    if (!reducedMotion && overlayRef.current) {
      const items = overlayRef.current.querySelectorAll('.mobile-nav-item');
      gsap.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.28, ease: 'power2.out' },
      );
      gsap.fromTo(
        items,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: 'power3.out', delay: 0.06 },
      );
    }

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      unlockScroll();
      focusTargetToRestore?.focus();
    };
  }, [open, onClose, lockScroll, unlockScroll, returnFocusTo, reducedMotion]);

  if (!open) return null;

  const handleNavigate = (id: string) => {
    onClose();
    window.setTimeout(() => {
      scrollTo(`#${id}`, -16);
    }, 60);
  };

  return (
    <div
      id="mobile-editorial-menu"
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#070709]/95 backdrop-blur-2xl px-5 pt-4 pb-8 overflow-y-auto"
    >
      {/* Top Pill Header */}
      <div className="frosted-obsidian flex items-center justify-between rounded-full px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <AureonLogo className="h-7 w-auto" decorative />
          <span className="font-sans text-xs font-medium tracking-[0.16em] uppercase text-[#F4F4F6]">
            Aureon Visuals
          </span>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[#F4F4F6] hover:border-[var(--border-gold)] hover:text-[#F3DF9B] transition-colors"
        >
          <X size={18} />
        </button>
      </div>

      {/* Editorial Navigation Links */}
      <nav aria-label="Mobile sections" className="my-auto py-8">
        <ul className="list-none m-0 p-0 divide-y divide-[var(--border-subtle)]">
          {MOBILE_LINKS.map((item) => (
            <li key={item.num} className="mobile-nav-item">
              {item.externalUrl ? (
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onClose}
                  className="flex w-full items-center justify-between py-4 text-left group min-h-[56px]"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#D4AF37]">{item.num}</span>
                    <span className="font-display text-4xl uppercase tracking-[-0.02em] text-[#F3DF9B]">
                      {item.label}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-2 text-[#D4AF37]">
                    <GoogleDriveIcon className="w-4 h-4" />
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => item.id && handleNavigate(item.id)}
                  className="flex w-full items-baseline justify-between py-4 text-left group min-h-[56px]"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#D4AF37]">{item.num}</span>
                    <span className="font-display text-4xl uppercase tracking-[-0.02em] text-[#F4F4F6] group-hover:text-[#F3DF9B] transition-colors">
                      {item.label}
                    </span>
                  </span>
                  <span className="text-sm text-[#707380] group-hover:text-[#D4AF37] transition-colors">
                    →
                  </span>
                </button>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Direct Contact Details */}
      <div className="mobile-nav-item flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-5">
        <button
          type="button"
          onClick={() => handleNavigate('contact')}
          className="w-full rounded-full bg-[#D4AF37] py-3.5 text-center text-xs font-medium uppercase tracking-[0.12em] text-[#070709]"
        >
          Start a Project
        </button>

        <div className="flex flex-col gap-2 text-xs">
          <a
            href={`mailto:${STUDIO_CONTACT.email}`}
            className="text-[#F4F4F6]/85 hover:text-[#F3DF9B] transition-colors py-1"
          >
            {STUDIO_CONTACT.email}
          </a>
          <a
            href={STUDIO_CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#A1A4B0] hover:text-[#F3DF9B] transition-colors py-1"
          >
            <span>Instagram ({STUDIO_CONTACT.instagramHandle})</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}
