import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { MagneticButton } from '../motion/MagneticButton';
import { STUDIO_CONTACT } from '../../lib/utils';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_CONTACT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = STUDIO_CONTACT.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#0D0E12] py-[var(--section-space)] border-t border-[var(--border-subtle)]"
    >
      <div className="aureon-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <h2 id="contact-heading" className="editorial-contact-title m-0">
              Let&apos;s make
              <br />
              something <span className="text-[#F3DF9B]">worth</span>
              <br />
              watching.
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <p className="text-sm sm:text-base text-[#A1A4B0] leading-relaxed m-0">
              Share your channel, brief, or raw footage concept directly with Akshit &amp; Ankit.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton strength={8}>
                <a
                  href={`mailto:${STUDIO_CONTACT.email}?subject=Project%20Inquiry%20%E2%80%94%20Aureon%20Visuals`}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#F4F4F6] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.08em] text-[#070709] hover:bg-[#F3DF9B] transition-colors min-h-[44px]"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight size={15} />
                </a>
              </MagneticButton>

              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-medium)] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.08em] text-[#F4F4F6] hover:border-[var(--border-gold)] hover:text-[#F3DF9B] transition-colors min-h-[44px]"
              >
                <span>Instagram</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="text-sm text-[#F4F4F6] hover:text-[#F3DF9B] transition-colors break-all"
              >
                {STUDIO_CONTACT.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
                data-cursor="link"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[#13151B] px-3.5 py-2 font-meta text-[11px] text-[#F3DF9B] hover:border-[var(--border-gold)] transition-colors min-h-[40px]"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div aria-live="polite" className="sr-only">
              {copied ? 'Email address copied to clipboard.' : ''}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
