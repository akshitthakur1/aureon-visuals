import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AureonLogo } from '../brand/AureonLogo';
import { useSmoothScroll } from '../motion/SmoothScroll';
import { DRIVE_VAULT_URL } from '../../data/projects';

interface NavbarProps {
  activeSection: string;
  mobileOpen: boolean;
  onOpenMobile: () => void;
  mobileTriggerRef: React.RefObject<HTMLButtonElement | null>;
}

const SECTION_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'studio', label: 'Studio' },
  { id: 'services', label: 'Services' },
];

export function Navbar({ activeSection, mobileOpen, onOpenMobile, mobileTriggerRef }: NavbarProps) {
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState(false);
  const [pillExpanded, setPillExpanded] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      setScrolled(window.scrollY > 140);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setPillExpanded(false);
    scrollTo(`#${targetId}`, -20);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[50] pointer-events-none">
      {/* Desktop: Integrated transparent bar at top -> Studio Finity morphing centered capsule on scroll */}
      <div className="hidden md:flex justify-center pt-5 px-6">
        {!scrolled ? (
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto flex w-full max-w-[1680px] items-center justify-between px-[clamp(4px,2vw,44px)] py-2"
          >
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollTo(0);
              }}
              className="flex items-center gap-3 group"
              aria-label="Aureon Visuals home"
            >
              <AureonLogo
                className="h-8 sm:h-9 w-auto transition-transform duration-300 group-hover:scale-105"
                decorative
              />
              <span className="font-sans text-[13px] font-medium tracking-[0.16em] uppercase text-[#F4F4F6]">
                Aureon <span className="text-[#D4AF37]">Visuals</span>
              </span>
            </a>

            <ul className="flex items-center gap-8 lg:gap-9 list-none m-0 p-0">
              {SECTION_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`editorial-link text-[13px] font-medium tracking-[0.04em] py-1 ${
                        isActive ? 'text-[#F3DF9B]' : 'text-[#F4F4F6]/85'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={DRIVE_VAULT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[13px] font-medium tracking-[0.04em] py-1 text-[#F3DF9B]"
                >
                  <span>Full Portfolio</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  aria-current={activeSection === 'contact' ? 'location' : undefined}
                  className={`editorial-link text-[13px] font-medium tracking-[0.04em] py-1 ${
                    activeSection === 'contact' ? 'text-[#F3DF9B]' : 'text-[#F4F4F6]/85'
                  }`}
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>
        ) : (
          <nav
            aria-label="Primary navigation"
            onMouseEnter={() => setPillExpanded(true)}
            onMouseLeave={() => setPillExpanded(false)}
            onFocus={() => setPillExpanded(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setPillExpanded(false);
              }
            }}
            className={`pointer-events-auto frosted-obsidian flex items-center justify-center rounded-full shadow-[0_14px_40px_rgba(0,0,0,0.5)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
              pillExpanded ? 'h-[52px] px-6 gap-6 w-auto' : 'h-[52px] w-[52px] px-0'
            }`}
          >
            {!pillExpanded ? (
              <button
                type="button"
                onClick={() => setPillExpanded(true)}
                aria-label="Expand navigation menu"
                className="flex h-full w-full items-center justify-center focus-visible:outline-offset-[-4px]"
              >
                <span className="flex flex-col gap-[5px]" aria-hidden="true">
                  <span className="block h-[1.5px] w-4 bg-[#F4F4F6]" />
                  <span className="block h-[1.5px] w-4 bg-[#D4AF37]" />
                </span>
              </button>
            ) : (
              <div className="flex items-center gap-6 whitespace-nowrap">
                <a
                  href="#work"
                  onClick={(e) => handleLinkClick(e, 'work')}
                  className={`editorial-link text-[13px] font-medium ${
                    activeSection === 'work' ? 'text-[#F3DF9B]' : 'text-[#F4F4F6]/85'
                  }`}
                >
                  Work
                </a>
                <a
                  href="#studio"
                  onClick={(e) => handleLinkClick(e, 'studio')}
                  className={`editorial-link text-[13px] font-medium ${
                    activeSection === 'studio' ? 'text-[#F3DF9B]' : 'text-[#F4F4F6]/85'
                  }`}
                >
                  Studio
                </a>
                <a
                  href="#top"
                  onClick={(e) => {
                    e.preventDefault();
                    setPillExpanded(false);
                    scrollTo(0);
                  }}
                  aria-label="Aureon Visuals top"
                  className="flex items-center justify-center px-1"
                >
                  <AureonLogo className="h-6 w-auto" decorative />
                </a>
                <a
                  href="#services"
                  onClick={(e) => handleLinkClick(e, 'services')}
                  className={`editorial-link text-[13px] font-medium ${
                    activeSection === 'services' ? 'text-[#F3DF9B]' : 'text-[#F4F4F6]/85'
                  }`}
                >
                  Services
                </a>
                <a
                  href={DRIVE_VAULT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[13px] font-medium text-[#F3DF9B]"
                >
                  <span>Full Portfolio</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className={`editorial-link text-[13px] font-medium ${
                    activeSection === 'contact' ? 'text-[#F3DF9B]' : 'text-[#F4F4F6]/85'
                  }`}
                >
                  Contact
                </a>
              </div>
            )}
          </nav>
        )}
      </div>

      {/* Mobile Compact Bar + Studio Finity Pill Toggle */}
      <div className="flex md:hidden items-center justify-between px-5 pt-4 pb-2 pointer-events-auto">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollTo(0);
          }}
          className={`flex items-center gap-2.5 transition-all duration-300 ${
            scrolled ? 'frosted-obsidian rounded-full px-3.5 py-2' : ''
          }`}
          aria-label="Aureon Visuals home"
        >
          <AureonLogo className="h-8 w-auto" decorative />
          <span className="font-sans text-xs font-medium tracking-[0.16em] uppercase text-[#F4F4F6]">
            Aureon
          </span>
        </a>

        <button
          ref={mobileTriggerRef}
          type="button"
          onClick={onOpenMobile}
          aria-expanded={mobileOpen}
          aria-controls="mobile-editorial-menu"
          aria-label="Open navigation menu"
          className="frosted-obsidian flex h-12 w-12 items-center justify-center rounded-full text-[#F4F4F6] hover:border-[var(--border-gold)] transition-colors"
        >
          <span className="flex flex-col gap-1.5" aria-hidden="true">
            <span className="block h-[1.5px] w-4 bg-[#F4F4F6]" />
            <span className="block h-[1.5px] w-4 bg-[#D4AF37]" />
          </span>
        </button>
      </div>
    </header>
  );
}
