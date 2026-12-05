import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { HeroScene3D } from './HeroScene3D';
import { PORTRAIT_ASSET_PATH, PROFILE_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onExploreWorks: () => void;
  onConnect: () => void;
  onScrollToAbout?: () => void;
}

export function HeroSection({
  onExploreWorks,
  onConnect,
  onScrollToAbout,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-20"
    >
      {/* Subtle architectural backdrop + single restrained lime ambient glow */}
      <div aria-hidden="true" className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full bg-[#B8FF2E]/[0.07] blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Typography Column */}
          <motion.div style={{ y: textY }} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#111317]/80 px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B8FF2E] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B8FF2E]" />
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#9BA3B0] uppercase">
                {PROFILE_INFO.location} · Creative &amp; Digital Marketing
              </span>
            </motion.div>

            {/* Primary Display Name */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-5xl leading-[0.94] font-extrabold tracking-tight text-[#F5F7FA] sm:text-7xl xl:text-[5.5rem]"
              >
                {PROFILE_INFO.name}
              </motion.h1>
            </div>

            {/* Role Stack */}
            <div className="mt-5 space-y-1">
              {PROFILE_INFO.roles.map((role, idx) => (
                <div key={role} className="overflow-hidden">
                  <motion.p
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.12 + idx * 0.09,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`font-display text-2xl leading-[1.12] font-bold tracking-tight sm:text-3xl lg:text-[2.35rem] ${
                      idx === 2 ? 'text-[#B8FF2E]' : 'text-[#F5F7FA]/88'
                    }`}
                  >
                    {role}
                  </motion.p>
                </div>
              ))}
            </div>

            {/* Short Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#9BA3B0] sm:text-lg"
            >
              {PROFILE_INFO.tagline}
            </motion.p>

            {/* CTAs + Portrait Preview Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onExploreWorks}
                data-cursor="EXPLORE"
                className="lime-glow-subtle group inline-flex items-center gap-2.5 rounded-full bg-[#B8FF2E] px-6 py-3.5 text-sm font-semibold text-[#0A0B0D] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#c8ff59]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onConnect}
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-semibold text-[#F5F7FA] backdrop-blur-sm transition-all duration-300 hover:border-[#B8FF2E]/60 hover:bg-[#B8FF2E]/10 hover:text-[#B8FF2E]"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </motion.div>

            {/* Dedicated Replaceable Portrait Badge Card in Hero */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.62 }}
              className="mt-10 inline-flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111317]/80 p-3 pr-5 backdrop-blur-md"
            >
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#B8FF2E]/30 bg-[#0D0F13]">
                <img
                  src={PORTRAIT_ASSET_PATH}
                  alt="Portrait of Shahal A"
                  width={56}
                  height={56}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5 font-mono-tech text-[10px] tracking-[0.18em] text-[#B8FF2E] uppercase">
                  <Sparkles className="h-3 w-3" />
                  <span>Digital Marketing &amp; Design</span>
                </div>
                <p className="mt-0.5 text-xs font-medium text-[#F5F7FA]">
                  12 Curated Visual Works · Finprov Intern
                </p>
                <p className="font-mono-tech text-[10px] text-[#9BA3B0]">
                  Calicut, Kerala · Visual Storytelling
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive 3D Visual */}
          <motion.div
            style={{ y: sceneY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111317]/60 backdrop-blur-sm">
              {/* Top HUD telemetry bar */}
              <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3">
                <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#9BA3B0] uppercase">
                  Interactive 3D Core
                </span>
                <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#B8FF2E] uppercase">
                  Move / Drag
                </span>
              </div>

              <HeroScene3D />

              {/* Bottom subtle editorial caption */}
              <div className="flex items-center justify-between border-t border-white/[0.06] px-5 py-3">
                <span className="font-mono-tech text-[10px] text-[#5E6673]">
                  STRATEGY × VISUAL CRAFT
                </span>
                <span className="font-mono-tech text-[10px] text-[#9BA3B0]">
                  SHAHAL.ONLINE
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Smooth Cinematic Transition Seam & Scroll Cue into About Me */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#0A0B0D]"
      />
      {onScrollToAbout && (
        <motion.button
          type="button"
          onClick={onScrollToAbout}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.85 }}
          aria-label="Scroll to About Me section"
          className="group absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#9BA3B0] transition-colors hover:text-[#B8FF2E] sm:flex"
        >
          <span className="font-mono-tech text-[10px] tracking-[0.24em] uppercase">
            About Me
          </span>
          <span className="relative h-7 w-px overflow-hidden bg-white/15">
            <motion.span
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-0 h-1/2 bg-[#B8FF2E]"
            />
          </span>
        </motion.button>
      )}
    </section>
  );
}
