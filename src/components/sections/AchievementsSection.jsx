import { ACHIEVEMENTS } from '../../data/portfolioData';
import { Reveal } from '../motion/RevealText';

const BADGE_STYLE = [
  'bg-[#E2B75B] text-[#111113]',
  'bg-[#DFA8A4] text-[#111113]',
  'bg-[#B5A8DF] text-[#111113]',
  'bg-[#95B89C] text-[#111113]',
];

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="border-t border-white/10 bg-[#111113] py-24 text-[#F5F3EE] lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E2B75B]">
                04 — Achievements &amp; Leadership
              </p>
              <h2 className="font-serif text-4xl font-light leading-[1.08] tracking-tight text-[#F5F3EE] sm:text-5xl">
                Competitions, hackathons &amp; <span className="italic text-[#DFA8A4]">leadership</span>.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-white/10 border-y border-white/15">
              {ACHIEVEMENTS.map((item, idx) => (
                <Reveal key={item.index} delay={idx * 0.05}>
                  <div className="flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`rounded-sm px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${BADGE_STYLE[idx % BADGE_STYLE.length]}`}
                        >
                          {item.award}
                        </span>
                        <span className="font-mono text-[11px] text-[#8E8E98]">
                          {item.category}
                        </span>
                      </div>
                      <h3 className="font-serif text-2xl font-normal text-[#F5F3EE] sm:text-3xl">
                        {item.title}
                      </h3>
                    </div>

                    <span className="font-serif text-2xl italic text-[#63636E]">
                      {item.index}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
