import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_LIST } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Experience"
          title="Work"
          highlight="Experience"
          description="Practical internship training in digital marketing paired with real-world retail sales and distribution operations."
        />

        <div className="mb-8 flex items-center gap-2.5">
          <Briefcase className="h-4 w-4 text-[#B8FF2E]" />
          <h3 className="font-mono-tech text-xs tracking-[0.2em] text-[#9BA3B0] uppercase">
            Professional Roles
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {EXPERIENCE_LIST.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111317]/85 p-6 transition-colors hover:border-white/20 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-display text-xl font-bold text-[#F5F7FA] sm:text-2xl">
                        {exp.organization}
                      </h4>
                      {exp.status === 'Active' && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B8FF2E]/40 bg-[#B8FF2E]/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium text-[#B8FF2E] uppercase">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF2E]" />
                          Current
                        </span>
                      )}
                    </div>
                    {exp.subtitle && (
                      <p className="mt-1 text-sm font-medium text-[#9BA3B0]">
                        {exp.subtitle}
                      </p>
                    )}
                    <p className="mt-1.5 text-base font-semibold text-[#B8FF2E]">
                      {exp.role}
                    </p>
                  </div>

                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono-tech text-[11px] text-[#9BA3B0]">
                    {exp.duration}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#9BA3B0]">
                  {exp.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.06] pt-5">
                <p className="mb-3 font-mono-tech text-[10px] tracking-[0.18em] text-[#5E6673] uppercase">
                  Key Responsibilities
                </p>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {exp.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#F5F7FA]/88"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B8FF2E]/85" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
