import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Expand, Layers, X } from 'lucide-react';
import {
  PORTFOLIO_WORKS,
  WORK_CATEGORIES,
  type PortfolioWork,
  type WorkCategory,
} from '../data/portfolioData';
import { SectionHeading } from './SectionHeading';
import { TiltCard } from './TiltCard';

export function WorksGallery() {
  const [selectedCategory, setSelectedCategory] = useState<WorkCategory>('All');
  const [activeWork, setActiveWork] = useState<PortfolioWork | null>(null);

  const filteredWorks = useMemo(() => {
    if (selectedCategory === 'All') return PORTFOLIO_WORKS;
    return PORTFOLIO_WORKS.filter((work) => work.category === selectedCategory);
  }, [selectedCategory]);

  const activeIndex = useMemo(() => {
    if (!activeWork) return -1;
    return filteredWorks.findIndex((w) => w.id === activeWork.id);
  }, [activeWork, filteredWorks]);

  const handleNext = () => {
    if (filteredWorks.length === 0 || activeIndex === -1) return;
    const nextIdx = (activeIndex + 1) % filteredWorks.length;
    setActiveWork(filteredWorks[nextIdx]);
  };

  const handlePrev = () => {
    if (filteredWorks.length === 0 || activeIndex === -1) return;
    const prevIdx = (activeIndex - 1 + filteredWorks.length) % filteredWorks.length;
    setActiveWork(filteredWorks[prevIdx]);
  };

  useEffect(() => {
    if (!activeWork) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveWork(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  const getCategoryCount = (cat: WorkCategory) => {
    if (cat === 'All') return PORTFOLIO_WORKS.length;
    return PORTFOLIO_WORKS.filter((w) => w.category === cat).length;
  };

  return (
    <section id="works" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Selected Works · 12 Visual Projects"
          title="Crafted Visuals &"
          highlight="Campaign Posters"
          description="An editorial collection of brand key visuals, culinary advertising composites, and expressive poster layouts built for visual impact."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio works by category"
          className="mb-10 flex flex-wrap items-center gap-2.5 sm:mb-12"
        >
          {WORK_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium tracking-wide transition-colors sm:text-sm ${
                  isSelected
                    ? 'border-[#B8FF2E] text-[#0A0B0D]'
                    : 'border-white/10 bg-[#111317]/70 text-[#9BA3B0] hover:border-white/25 hover:text-[#F5F7FA]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="works-category-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#B8FF2E]"
                  />
                )}
                <span>{category}</span>
                <span
                  className={`font-mono-tech text-[11px] ${
                    isSelected ? 'text-[#0A0B0D]/75' : 'text-[#5E6673]'
                  }`}
                >
                  {String(getCategoryCount(category)).padStart(2, '0')}
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive Editorial Masonry Gallery (preserves natural poster proportions) */}
        <motion.div layout className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {filteredWorks.map((work, idx) => (
              <motion.article
                key={work.id}
                layout
                initial={{ opacity: 0, y: 32, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.04, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="break-inside-avoid"
              >
                <TiltCard
                  maxTilt={7}
                  cursorLabel="VIEW"
                  onClick={() => setActiveWork(work)}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#111317] transition-colors duration-300 hover:border-[#B8FF2E]/45"
                >
                  {/* Large Uncropped Image Preview */}
                  <div className="relative overflow-hidden bg-[#0D0F13]">
                    <motion.img
                      src={work.imagePath}
                      alt={`${work.title} — ${work.visualFormat}`}
                      loading={idx < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="block h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />

                    {/* Subtle Top Index Badge */}
                    <div className="pointer-events-none absolute top-3.5 left-3.5 flex items-center gap-2 rounded-full border border-white/15 bg-[#0A0B0D]/75 px-3 py-1 backdrop-blur-md">
                      <span className="font-mono-tech text-[10px] font-medium text-[#B8FF2E]">
                        {work.index}
                      </span>
                      <span className="h-2.5 w-px bg-white/15" />
                      <span className="font-mono-tech text-[10px] tracking-wider text-[#F5F7FA]/85 uppercase">
                        {work.visualFormat}
                      </span>
                    </div>

                    {/* Hover Fullscreen Trigger Indicator */}
                    <div className="pointer-events-none absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0A0B0D]/75 text-[#F5F7FA] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:border-[#B8FF2E]/60 group-hover:text-[#B8FF2E] group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </div>

                    {/* Bottom subtle vignette gradient only for readability */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A0B0D]/80 via-[#0A0B0D]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </div>

                  {/* Card Footer */}
                  <div className="flex items-start justify-between gap-3 border-t border-white/[0.06] bg-[#111317] p-4 sm:p-5">
                    <div>
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#9BA3B0] uppercase">
                        {work.category}
                      </span>
                      <h3 className="mt-1 font-display text-base font-bold leading-snug text-[#F5F7FA] transition-colors group-hover:text-[#B8FF2E] sm:text-lg">
                        {work.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveWork(work);
                      }}
                      aria-label={`Open full preview of ${work.title}`}
                      className="mt-1 shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-tech text-[10px] tracking-wider text-[#9BA3B0] uppercase transition-colors group-hover:border-[#B8FF2E]/40 group-hover:text-[#B8FF2E]"
                    >
                      Open
                    </button>
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Full-Screen Project Preview Lightbox */}
      <AnimatePresence>
        {activeWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeWork.title}
            onClick={() => setActiveWork(null)}
            className="fixed inset-0 z-[90] flex flex-col bg-[#060709]/94 backdrop-blur-xl"
          >
            {/* Lightbox Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between border-b border-white/10 px-4 py-3.5 sm:px-8"
            >
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-[#B8FF2E]/40 bg-[#B8FF2E]/10 px-2.5 py-0.5 font-mono-tech text-xs text-[#B8FF2E]">
                  {activeWork.index} / {String(PORTFOLIO_WORKS.length).padStart(2, '0')}
                </span>
                <span className="hidden font-mono-tech text-xs tracking-wider text-[#9BA3B0] uppercase sm:inline">
                  {activeWork.category}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous work"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F7FA] transition-colors hover:border-[#B8FF2E]/60 hover:text-[#B8FF2E]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next work"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F7FA] transition-colors hover:border-[#B8FF2E]/60 hover:text-[#B8FF2E]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveWork(null)}
                  aria-label="Close project preview"
                  className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#B8FF2E]/60 hover:text-[#B8FF2E]"
                >
                  <span>Close</span>
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Lightbox Content */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto grid flex-1 w-full max-w-7xl grid-cols-1 items-center gap-6 overflow-y-auto px-4 py-6 sm:px-8 lg:grid-cols-12 lg:gap-10"
            >
              {/* Artwork Canvas */}
              <motion.div
                key={activeWork.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-center lg:col-span-8"
              >
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0E1015] shadow-2xl">
                  <img
                    src={activeWork.imagePath}
                    alt={activeWork.title}
                    className="max-h-[68vh] w-auto max-w-full object-contain lg:max-h-[74vh]"
                  />
                </div>
              </motion.div>

              {/* Editorial Artwork Details */}
              <div className="flex flex-col justify-center space-y-6 lg:col-span-4">
                <div>
                  <span className="font-mono-tech text-xs tracking-[0.2em] text-[#B8FF2E] uppercase">
                    {activeWork.visualFormat}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-tight text-[#F5F7FA] sm:text-3xl">
                    {activeWork.title}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#9BA3B0] sm:text-base">
                  {activeWork.summary}
                </p>

                <div>
                  <div className="mb-2.5 flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.16em] text-[#9BA3B0] uppercase">
                    <Layers className="h-3.5 w-3.5 text-[#B8FF2E]" />
                    <span>Visual Craft Elements</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeWork.craftElements.map((el) => (
                      <span
                        key={el}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#F5F7FA]/90"
                      >
                        {el}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#111317] p-4">
                  <div className="flex items-center justify-between font-mono-tech text-[11px]">
                    <span className="text-[#5E6673]">CATEGORY</span>
                    <span className="text-[#F5F7FA]">{activeWork.category}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between font-mono-tech text-[11px]">
                    <span className="text-[#5E6673]">ASSET FILE</span>
                    <span className="text-[#9BA3B0]">{activeWork.filename}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Thumbnail Strip */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="border-t border-white/10 px-4 py-3 sm:px-8"
            >
              <div className="mx-auto flex max-w-5xl items-center justify-start gap-2.5 overflow-x-auto pb-1 sm:justify-center">
                {filteredWorks.map((item) => {
                  const isCurrent = item.id === activeWork.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveWork(item)}
                      aria-label={`Preview ${item.title}`}
                      className={`relative h-12 w-10 shrink-0 overflow-hidden rounded-lg border transition-all ${
                        isCurrent
                          ? 'scale-105 border-[#B8FF2E] ring-2 ring-[#B8FF2E]/40'
                          : 'border-white/15 opacity-55 hover:opacity-95'
                      }`}
                    >
                      <img
                        src={item.imagePath}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
