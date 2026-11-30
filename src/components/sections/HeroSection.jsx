import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between bg-[#111113] pt-28 pb-12 text-[#F5F3EE] lg:pt-32 lg:pb-14"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-6 sm:px-10 lg:px-14">
        {/* Top Line */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5"
        >
          <span className="font-mono text-sm font-bold uppercase tracking-[0.18em] text-[#E2B75B] sm:text-base">
            {PROFILE.heroEyebrow}
          </span>
          <span className="font-sans text-sm font-bold tracking-wide text-[#F5F3EE] sm:text-base">
            {PROFILE.identity}
          </span>
        </motion.div>

        {/* Main Editorial Split */}
        <div className="my-auto grid grid-cols-1 items-center gap-12 py-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[clamp(3rem,6.2vw,5.6rem)] font-light leading-[1.02] tracking-tight text-[#F5F3EE]"
            >
              Turning <span className="italic text-[#E2B75B]">thoughtful</span> ideas into{' '}
              <span className="italic text-[#DFA8A4]">meaningful</span> digital experiences.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-8 max-w-xl space-y-3 border-l-2 border-[#E2B75B] pl-5"
            >
              <p className="font-serif text-2xl italic text-[#F5F3EE]/90">
                &ldquo;{PROFILE.heroTagline}&rdquo;
              </p>
              <p className="font-sans text-sm leading-relaxed text-[#B4B4BC] sm:text-base">
                {PROFILE.heroSupporting}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#E2B75B] px-7 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#111113] transition-colors hover:bg-[#F5F3EE]"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#E2B75B] hover:text-[#E2B75B]"
              >
                Let&apos;s Connect
              </button>
            </motion.div>
          </div>

          {/* Right Portrait */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="mx-auto max-w-[365px]">
              <div className="overflow-hidden rounded-lg bg-[#1A1A1D]">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  {!imgError ? (
                    <img
                      src="/portrait.jpg"
                      alt="Amrin J — UI/UX and Product Designer"
                      onError={() => setImgError(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="font-serif text-5xl italic text-[#E2B75B]">AJ</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="font-medium text-[#F5F3EE]">{PROFILE.name}</span>
                <span className="font-mono text-[11px] text-[#A1A1AA]">
                  Kongu Engineering College · &apos;27
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Anchor */}
        <div className="flex items-center justify-between border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="inline-flex items-center gap-2 font-sans text-xs text-[#A1A1AA] transition-colors hover:text-[#E2B75B]"
          >
            <ArrowDown className="h-3.5 w-3.5" />
            <span>Scroll to About</span>
          </button>
          <span className="font-mono text-[11px] text-[#7A7A85]">
            {PROFILE.availabilityText}
          </span>
        </div>
      </div>
    </section>
  );
}
