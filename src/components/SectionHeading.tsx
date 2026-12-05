import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="mb-3 inline-flex items-center gap-2.5"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF2E]" />
          <span className="font-mono-tech text-xs tracking-[0.22em] text-[#9BA3B0] uppercase">
            {eyebrow}
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-3xl leading-[1.05] font-bold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-5xl"
        >
          {title}{' '}
          {highlight && <span className="text-[#B8FF2E]">{highlight}</span>}
        </motion.h2>
      </div>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="max-w-md text-sm leading-relaxed text-[#9BA3B0] md:text-base"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
