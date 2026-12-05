import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Globe, Mail, Phone } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { Floating3DAccent } from './Floating3DAccent';

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const handleCopy = async (text: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-32"
    >
      {/* Subtle 3D wireframe knot floating in background */}
      <div className="pointer-events-none absolute -right-20 top-10 h-[360px] w-[360px] opacity-70 lg:right-8 lg:h-[420px] lg:w-[420px]">
        <Floating3DAccent />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/10 bg-[#111317]/80 p-7 backdrop-blur-md sm:p-12 lg:p-16"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF2E]" />
                <span className="font-mono-tech text-xs tracking-[0.22em] text-[#9BA3B0] uppercase">
                  Get In Touch
                </span>
              </div>

              <h2 className="font-display text-3xl leading-[1.03] font-extrabold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-6xl">
                Let&apos;s Build Something{' '}
                <span className="text-[#B8FF2E]">Memorable.</span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9BA3B0] sm:text-lg">
                Open to digital marketing opportunities, brand visual design collaborations,
                and creative storytelling projects.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href={PROFILE_INFO.contact.emailHref}
                  className="lime-glow-subtle inline-flex items-center gap-2 rounded-full bg-[#B8FF2E] px-6 py-3.5 text-sm font-semibold text-[#0A0B0D] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#c8ff59]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send an Email</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={PROFILE_INFO.contact.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-[#F5F7FA] transition-colors hover:border-[#B8FF2E]/60 hover:text-[#B8FF2E]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {PROFILE_INFO.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3.5 lg:col-span-5">
              {/* Phone Card */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0A0B0D]/70 p-4 transition-colors hover:border-[#B8FF2E]/40">
                <a
                  href={PROFILE_INFO.contact.phoneHref}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B8FF2E]/25 bg-[#B8FF2E]/10 text-[#B8FF2E]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono-tech text-[10px] tracking-[0.16em] text-[#5E6673] uppercase">
                      Phone
                    </span>
                    <span className="block truncate text-sm font-semibold text-[#F5F7FA]">
                      {PROFILE_INFO.contact.phoneDisplay}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_INFO.contact.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#9BA3B0] transition-colors hover:text-[#B8FF2E]"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-3.5 w-3.5 text-[#B8FF2E]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Email Card */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0A0B0D]/70 p-4 transition-colors hover:border-[#B8FF2E]/40">
                <a
                  href={PROFILE_INFO.contact.emailHref}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B8FF2E]/25 bg-[#B8FF2E]/10 text-[#B8FF2E]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono-tech text-[10px] tracking-[0.16em] text-[#5E6673] uppercase">
                      Email
                    </span>
                    <span className="block truncate text-sm font-semibold text-[#F5F7FA]">
                      {PROFILE_INFO.contact.email}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_INFO.contact.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#9BA3B0] transition-colors hover:text-[#B8FF2E]"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-[#B8FF2E]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* Portfolio Link Card */}
              <a
                href={PROFILE_INFO.contact.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0A0B0D]/70 p-4 transition-colors hover:border-[#B8FF2E]/40"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B8FF2E]/25 bg-[#B8FF2E]/10 text-[#B8FF2E]">
                    <Globe className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono-tech text-[10px] tracking-[0.16em] text-[#5E6673] uppercase">
                      Portfolio
                    </span>
                    <span className="block truncate text-sm font-semibold text-[#F5F7FA]">
                      {PROFILE_INFO.contact.portfolioUrl}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9BA3B0]" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 text-xs text-[#5E6673] sm:flex-row">
          <p className="font-mono-tech">
            © {new Date().getFullYear()} SHAHAL A. ALL RIGHTS RESERVED.
          </p>
          <p className="font-mono-tech tracking-wider uppercase">
            Digital Marketer · Creative Thinker · Visual Storyteller
          </p>
        </footer>
      </div>
    </section>
  );
}
