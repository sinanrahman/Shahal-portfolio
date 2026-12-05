import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';

export function EducationSection() {
  return (
    <section id="education" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Academic Foundation"
          title="Education &"
          highlight="Qualifications"
          description="Focused training in digital marketing paired with a commerce academic background."
        />

        <div className="mb-8 flex items-center gap-2.5">
          <GraduationCap className="h-4 w-4 text-[#B8FF2E]" />
          <h3 className="font-mono-tech text-xs tracking-[0.2em] text-[#9BA3B0] uppercase">
            Academic Timeline
          </h3>
        </div>

        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
          {EDUCATION_LIST.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-[#111317]/85 p-6 transition-colors duration-300 hover:border-[#B8FF2E]/40 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-2.5 w-2.5 rounded-full border-2 ${
                        edu.status
                          ? 'border-[#B8FF2E] bg-[#B8FF2E] shadow-[0_0_12px_rgba(184,255,46,0.7)]'
                          : 'border-[#B8FF2E]/60 bg-[#0A0B0D]'
                      }`}
                    />
                    <span className="font-mono-tech text-[11px] tracking-wider text-[#B8FF2E] uppercase">
                      {edu.period}
                    </span>
                  </div>
                  {edu.status && (
                    <span className="rounded-full border border-[#B8FF2E]/35 bg-[#B8FF2E]/10 px-2.5 py-0.5 font-mono-tech text-[10px] text-[#B8FF2E]">
                      {edu.status}
                    </span>
                  )}
                </div>

                <h4 className="mt-4 font-display text-xl font-bold leading-snug text-[#F5F7FA] transition-colors group-hover:text-[#B8FF2E]">
                  {edu.qualification}
                </h4>
                <p className="mt-2 text-sm text-[#9BA3B0]">{edu.institution}</p>
              </div>

              <div className="mt-6 border-t border-white/[0.06] pt-4">
                <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#5E6673] uppercase">
                  0{idx + 1} / Milestone
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
