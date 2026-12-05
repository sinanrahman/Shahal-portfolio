import { motion } from 'framer-motion';
import {
  Camera,
  Gauge,
  Globe,
  KeyRound,
  Megaphone,
  PenTool,
  Search,
  Share2,
} from 'lucide-react';
import { SKILLS_LIST } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';

const SKILL_ICONS: Record<string, typeof Search> = {
  seo: Search,
  wordpress: Globe,
  'google-ads': Megaphone,
  smm: Share2,
  'content-creation': PenTool,
  videography: Camera,
  'keyword-research': KeyRound,
  'website-optimisation': Gauge,
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Capabilities"
          title="Core Skills &"
          highlight="Toolkit"
          description="Practical digital marketing, web design, and visual production capabilities tailored for modern brands."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILLS_LIST.map((skill, idx) => {
            const Icon = SKILL_ICONS[skill.id] ?? Search;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(idx * 0.05, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard
                  maxTilt={9}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111317]/85 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-[#B8FF2E]/45 hover:bg-[#16191F]"
                >
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#B8FF2E] transition-all duration-300 group-hover:border-[#B8FF2E]/40 group-hover:bg-[#B8FF2E]/15 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#5E6673] uppercase group-hover:text-[#9BA3B0]">
                        {skill.shortTag}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold leading-snug text-[#F5F7FA] transition-colors group-hover:text-[#B8FF2E]">
                      {skill.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#9BA3B0]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <span className="font-mono-tech text-[11px] text-[#5E6673] uppercase">
                      Focus
                    </span>
                    <span className="font-mono-tech text-[11px] text-[#F5F7FA]/85">
                      {skill.focusArea}
                    </span>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
