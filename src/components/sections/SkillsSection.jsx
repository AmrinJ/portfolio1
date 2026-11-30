import { useState } from 'react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { Reveal } from '../motion/RevealText';

const CATEGORY_TOP_BORDER = {
  ux: 'border-t-2 border-[#DFA8A4]',
  ui: 'border-t-2 border-[#E2B75B]',
  tools: 'border-t-2 border-[#B5A8DF]',
  tech: 'border-t-2 border-[#95B89C]',
};

const CATEGORY_LABEL_COLOR = {
  ux: 'text-[#DFA8A4]',
  ui: 'text-[#E2B75B]',
  tools: 'text-[#B5A8DF]',
  tech: 'text-[#95B89C]',
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="border-t border-white/10 bg-[#111113] py-24 text-[#F5F3EE] lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <Reveal>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#95B89C]">
              02 — Skills &amp; Expertise
            </p>
            <h2 className="font-serif text-4xl font-light leading-[1.08] tracking-tight text-[#F5F3EE] sm:text-5xl">
              Design, Prototyping &amp; <span className="italic text-[#E2B75B]">Development</span>
            </h2>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`rounded-full px-4 py-1.5 font-sans text-xs transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#F5F3EE] font-medium text-[#111113]'
                    : 'border border-white/15 text-[#B4B4BC] hover:border-white/40 hover:text-[#F5F3EE]'
                }`}
              >
                All
              </button>
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`rounded-full px-4 py-1.5 font-sans text-xs transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-[#F5F3EE] font-medium text-[#111113]'
                      : 'border border-white/15 text-[#B4B4BC] hover:border-white/40 hover:text-[#F5F3EE]'
                  }`}
                >
                  {cat.title}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Clean Matte Architectural Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleCategories.map((category, catIdx) => (
            <Reveal key={category.id} delay={catIdx * 0.05}>
              <div
                className={`flex h-full flex-col justify-between bg-[#19191D] p-8 ${CATEGORY_TOP_BORDER[category.id]}`}
              >
                <div>
                  <div className="flex items-baseline justify-between border-b border-white/10 pb-4">
                    <h3 className={`font-serif text-3xl font-normal ${CATEGORY_LABEL_COLOR[category.id]}`}>
                      {category.title}
                    </h3>
                    <span className="font-mono text-xs text-[#7A7A85]">
                      {String(category.skills.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/10 bg-[#222227] px-3.5 py-1.5 font-sans text-xs text-[#E5E3DD] transition-colors hover:border-[#E2B75B]/60 hover:text-[#E2B75B]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
