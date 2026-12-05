import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Compass, Layers3, TrendingUp } from 'lucide-react';
import { PORTRAIT_ASSET_PATH, PROFILE_INFO } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';

const PILLARS = [
  {
    icon: TrendingUp,
    title: 'Performance Mindset',
    detail: 'Grounded in SEO, Google Ads, and keyword research for measurable reach.',
  },
  {
    icon: Layers3,
    title: 'Visual Storytelling',
    detail: 'Poster design, product visuals, and videography built to hold attention.',
  },
  {
    icon: Compass,
    title: 'Real Market Insight',
    detail: 'One year in retail sales & distribution shaping practical customer intuition.',
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'center center'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const introY = useTransform(scrollYProgress, [0, 1], [20, 0]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] py-24 sm:py-32"
    >
      {/* Subtle atmospheric bridge continuing smoothly from Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-[12%] h-64 w-[520px] rounded-full bg-[#B8FF2E]/[0.04] blur-[120px]"
      />
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="About Me"
          title="Strategy Meets"
          highlight="Visual Direction"
          description="Combining creative execution, digital marketing fundamentals, and frontline retail understanding."
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Dedicated Replaceable Portrait Card */}
          <motion.div
            style={{ y: portraitY }}
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <TiltCard maxTilt={6} className="overflow-hidden rounded-3xl border border-white/10 bg-[#111317]">
              <div className="relative aspect-square w-full overflow-hidden bg-[#0D0F13]">
                <img
                  src={PORTRAIT_ASSET_PATH}
                  alt="Portrait of Shahal A"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0B0D]/80 via-[#0A0B0D]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-[#0A0B0D]/80 p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-display text-base font-bold text-[#F5F7FA]">
                        {PROFILE_INFO.name}
                      </p>
                      <p className="font-mono-tech text-[11px] text-[#B8FF2E]">
                        Digital Marketer &amp; Visual Storyteller
                      </p>
                    </div>
                    <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono-tech text-[10px] text-[#9BA3B0]">
                      CALICUT
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Verified CV Narrative + Pillars */}
          <motion.div style={{ y: introY }} className="space-y-8 lg:col-span-7">
            <div className="space-y-5">
              {PROFILE_INFO.aboutParagraphs.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className={`leading-relaxed ${
                    idx === 0
                      ? 'font-display text-xl font-semibold text-[#F5F7FA] sm:text-2xl'
                      : 'text-base text-[#9BA3B0] sm:text-lg'
                  }`}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: 0.1 + idx * 0.08 }}
                    className="rounded-2xl border border-white/10 bg-[#111317]/80 p-5 transition-colors hover:border-[#B8FF2E]/35"
                  >
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#B8FF2E]/25 bg-[#B8FF2E]/10 text-[#B8FF2E]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-display text-sm font-bold text-[#F5F7FA]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9BA3B0]">
                      {pillar.detail}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
