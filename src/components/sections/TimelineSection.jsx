import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Flag, MapPin, Check } from 'lucide-react';
import { TIMELINE_ITEMS } from '../../data/portfolioData';
import { Reveal } from '../motion/RevealText';

// Winding game-field path coordinates inside a 1000 x 260 viewBox
const NODES = [
  { x: 90, y: 175 },
  { x: 295, y: 78 },
  { x: 500, y: 185 },
  { x: 710, y: 80 },
  { x: 910, y: 155 },
];

const TRACK_PATH =
  'M 90 175 C 175 175, 210 78, 295 78 C 380 78, 415 185, 500 185 C 585 185, 625 80, 710 80 C 795 80, 845 155, 910 155';

// Exact cumulative path fractions matching each node along TRACK_PATH
const NODE_PROGRESS = [0, 0.26, 0.52, 0.77, 1];

export default function TimelineSection() {
  const [activeIdx, setActiveIdx] = useState(3); // Default to "Current" final-year stage
  const [photoIdx, setPhotoIdx] = useState(0);

  const activeStage = TIMELINE_ITEMS[activeIdx] || TIMELINE_ITEMS[0];
  const stageImages = activeStage.images || [];
  const activePhoto = stageImages[photoIdx] || stageImages[0] || null;

  useEffect(() => {
    setPhotoIdx(0);
  }, [activeIdx]);

  const handlePrev = () => setActiveIdx((prev) => Math.max(0, prev - 1));
  const handleNext = () =>
    setActiveIdx((prev) => Math.min(TIMELINE_ITEMS.length - 1, prev + 1));

  return (
    <section className="border-t border-white/10 bg-[#151518] py-24 text-[#F5F3EE] lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <Reveal>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#95B89C]">
              05 — Education Journey Track
            </p>
            <h2 className="font-serif text-4xl font-light leading-[1.08] tracking-tight text-[#F5F3EE] sm:text-5xl">
              From <span className="italic text-[#DFA8A4]">2023</span> to{' '}
              <span className="italic text-[#E2B75B]">2027</span> — Checkpoint by Checkpoint
            </h2>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                disabled={activeIdx === 0}
                aria-label="Previous stage"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F5F3EE] transition-colors hover:border-[#E2B75B] hover:text-[#E2B75B] disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-[84px] text-center font-mono text-xs text-[#B4B4BC]">
                Stage {activeStage.stage} / 0{TIMELINE_ITEMS.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                disabled={activeIdx === TIMELINE_ITEMS.length - 1}
                aria-label="Next stage"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F5F3EE] transition-colors hover:border-[#E2B75B] hover:text-[#E2B75B] disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>

        {/* Desktop / Tablet Interactive Game Field */}
        <Reveal delay={0.08}>
          <div className="mt-10 hidden md:block">
            <div
              className="relative overflow-hidden rounded-xl border border-white/10 bg-[#121614] p-6"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            >
              {/* Field Corner Yardage Markers */}
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-[#7A847D]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3 w-3 text-[#DFA8A4]" /> Start · 2023
                </span>
                <span>Click any checkpoint along the tracking line</span>
                <span className="inline-flex items-center gap-1.5">
                  <Flag className="h-3 w-3 text-[#E2B75B]" /> Goal · 2027
                </span>
              </div>

              {/* Interactive SVG Tracking Path + Nodes */}
              <div className="relative h-[260px] w-full">
                <svg
                  viewBox="0 0 1000 260"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  {/* Base dashed route */}
                  <path
                    d={TRACK_PATH}
                    fill="none"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="3"
                    strokeDasharray="8 8"
                    strokeLinecap="round"
                  />

                  {/* Animated active tracking line */}
                  <motion.path
                    d={TRACK_PATH}
                    fill="none"
                    stroke="#E2B75B"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: NODE_PROGRESS[activeIdx] }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>

                {/* Interactive Stage Nodes overlaid accurately */}
                {TIMELINE_ITEMS.map((item, idx) => {
                  const pos = NODES[idx];
                  const isActive = idx === activeIdx;
                  const isCompleted = idx < activeIdx;

                  return (
                    <button
                      key={item.stage}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      style={{
                        left: `${(pos.x / 1000) * 100}%`,
                        top: `${(pos.y / 260) * 100}%`,
                      }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                      aria-label={`Select Stage ${item.stage}: ${item.period}`}
                    >
                      {/* Active player halo */}
                      {isActive && (
                        <motion.span
                          layoutId="game-active-ring"
                          className="absolute -inset-3 rounded-full border border-[#E2B75B]/70 bg-[#E2B75B]/15"
                          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                        />
                      )}

                      <span
                        className={`relative flex h-11 w-11 items-center justify-center rounded-full border-2 font-mono text-xs font-semibold transition-all duration-300 ${
                          isActive
                            ? 'scale-110 border-[#E2B75B] bg-[#E2B75B] text-[#111113] shadow-lg'
                            : isCompleted
                            ? 'border-[#E2B75B] bg-[#1C211D] text-[#E2B75B]'
                            : 'border-white/25 bg-[#181A19] text-[#A1A1AA] group-hover:border-white/60 group-hover:text-[#F5F3EE]'
                        }`}
                      >
                        {isCompleted ? <Check className="h-4 w-4" /> : item.stage}
                      </span>

                      {/* Checkpoint Label */}
                      <div
                        className={`mt-2.5 flex flex-col items-center whitespace-nowrap text-center ${
                          idx % 2 === 1 ? '-translate-y-24' : ''
                        }`}
                      >
                        <span
                          className={`font-serif text-lg leading-none ${
                            isActive ? 'text-[#E2B75B] italic' : 'text-[#F5F3EE]'
                          }`}
                        >
                          {item.period}
                        </span>
                        <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-[#9CA3AF]">
                          {item.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Mobile Vertical Tracking Line */}
        <div className="mt-8 space-y-3 md:hidden">
          <div className="relative pl-8">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-3 top-4 w-[2px] bg-white/15"
            />
            <motion.div
              aria-hidden="true"
              animate={{
                height: `${(activeIdx / Math.max(1, TIMELINE_ITEMS.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.45 }}
              className="absolute left-3 top-4 w-[2px] bg-[#E2B75B]"
            />

            <div className="space-y-3">
              {TIMELINE_ITEMS.map((item, idx) => {
                const isActive = idx === activeIdx;
                const isCompleted = idx < activeIdx;
                return (
                  <button
                    key={item.stage}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`relative flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left transition-colors ${
                      isActive
                        ? 'border-[#E2B75B] bg-[#1E1E24]'
                        : 'border-white/10 bg-[#19191E]'
                    }`}
                  >
                    <span
                      className={`absolute -left-[26px] flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-mono ${
                        isActive
                          ? 'border-[#E2B75B] bg-[#E2B75B] text-[#111113]'
                          : isCompleted
                          ? 'border-[#E2B75B] bg-[#1C211D] text-[#E2B75B]'
                          : 'border-white/25 bg-[#151518] text-[#8E8E98]'
                      }`}
                    >
                      {isCompleted ? '✓' : idx + 1}
                    </span>
                    <div>
                      <span className="font-serif text-xl italic text-[#E2B75B]">
                        {item.period}
                      </span>
                      <span className="ml-2.5 font-sans text-xs text-[#D4D4DC]">
                        {item.label}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[#8E8E98]">
                      {item.metric}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Stage Detail & Image Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.stage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-8 grid grid-cols-1 gap-8 rounded-xl border border-white/10 bg-[#1B1B20] p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
          >
            {/* Stage Information */}
            <div className={stageImages.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'}>
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="rounded-sm px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#111113]"
                  style={{ backgroundColor: activeStage.accent }}
                >
                  Checkpoint {activeStage.stage} · {activeStage.period}
                </span>
                <span className="font-mono text-xs text-[#A1A1AA]">
                  {activeStage.metric} · {activeStage.metricLabel}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-3xl font-normal leading-snug text-[#F5F3EE] sm:text-4xl">
                {activeStage.title}
              </h3>
              <p className="mt-1.5 font-sans text-xs uppercase tracking-[0.15em] text-[#E2B75B]">
                {activeStage.subtitle}
              </p>
              <p className="mt-4 font-sans text-sm font-light leading-relaxed text-[#C4C4CC] sm:text-base">
                {activeStage.description}
              </p>

              {/* Multi-photo Thumbnails if this stage has multiple photos */}
              {stageImages.length > 1 && (
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-[#8E8E98]">
                    Stage Gallery ({stageImages.length} photos)
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {stageImages.map((img, i) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setPhotoIdx(i)}
                        className={`h-14 w-20 overflow-hidden rounded border-2 transition-all ${
                          photoIdx === i
                            ? 'border-[#E2B75B] opacity-100'
                            : 'border-transparent opacity-55 hover:opacity-90'
                        }`}
                      >
                        <img
                          src={img.src}
                          alt={img.caption}
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Stage Photo Display */}
            {activePhoto && (
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-lg bg-[#111113]">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={activePhoto.src}
                      alt={activePhoto.caption}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="border-t border-white/10 px-4 py-3">
                    <p className="font-sans text-xs text-[#D4D4DC]">{activePhoto.caption}</p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
