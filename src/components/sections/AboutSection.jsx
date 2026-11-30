import { ArrowRight } from 'lucide-react';
import { PROFILE, DESIGN_PRINCIPLES } from '../../data/portfolioData';
import { Reveal } from '../motion/RevealText';

const PRINCIPLE_RULES = [
  'border-t-2 border-[#DFA8A4]',
  'border-t-2 border-[#E2B75B]',
  'border-t-2 border-[#95B89C]',
];

const PRINCIPLE_NUM_COLOR = [
  'text-[#DFA8A4]',
  'text-[#E2B75B]',
  'text-[#95B89C]',
];

export default function AboutSection() {
  return (
    <section id="about" className="border-t border-white/10 bg-[#151518] py-24 text-[#F5F3EE] lg:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <Reveal>
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#DFA8A4]">
            01 — About Me
          </p>
        </Reveal>

        {/* Story + Kongu Engineering College Card */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal delay={0.04}>
              <h2 className="font-serif text-4xl font-light leading-[1.08] tracking-tight text-[#F5F3EE] sm:text-5xl lg:text-[3.6rem]">
                &ldquo;Good design is not just how it looks. It&apos;s how it{' '}
                <span className="italic text-[#E2B75B]">makes people feel</span>.&rdquo;
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5 font-sans text-base font-light leading-[1.8] text-[#C4C4CC]">
                <p>{PROFILE.aboutIntro}</p>
                <p>{PROFILE.aboutProcessNote}</p>
              </div>
            </Reveal>
          </div>

          {/* Education Block with Real Campus Photo */}
          <div className="lg:col-span-5">
            <Reveal delay={0.14}>
              <div className="overflow-hidden border-t-2 border-[#E2B75B] bg-[#1C1C20]">
                {PROFILE.education.campusImage && (
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#111113]">
                    <img
                      src={PROFILE.education.campusImage}
                      alt="Kongu Engineering College Campus"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="p-7 sm:p-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E2B75B]">
                    Education
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-normal leading-tight text-[#F5F3EE]">
                    {PROFILE.education.degree}
                  </h3>
                  <p className="mt-1.5 font-sans text-sm text-[#B4B4BC]">
                    {PROFILE.education.institution}
                  </p>

                  <dl className="mt-7 grid grid-cols-2 gap-6 border-t border-white/10 pt-5">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E98]">
                        Expected Graduation
                      </dt>
                      <dd className="mt-1 font-serif text-3xl text-[#F5F3EE]">
                        {PROFILE.education.expectedGraduation}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E98]">
                        CGPA
                      </dt>
                      <dd className="mt-1 font-serif text-3xl text-[#E2B75B]">
                        {PROFILE.education.cgpa}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Principles: Clean 3-Column Swiss Grid */}
        <div className="mt-20">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <h3 className="font-serif text-3xl font-light text-[#F5F3EE] sm:text-4xl">
                How I Approach Design
              </h3>
              <a
                href="#skills"
                className="editorial-link self-start font-mono text-[11px] uppercase tracking-[0.16em] text-[#E2B75B] sm:self-auto"
              >
                Skills &amp; Tools <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DESIGN_PRINCIPLES.map((principle, idx) => (
              <Reveal key={principle.number} delay={idx * 0.06}>
                <div
                  className={`h-full bg-[#1B1B1F] p-8 ${PRINCIPLE_RULES[idx % PRINCIPLE_RULES.length]}`}
                >
                  <span
                    className={`font-serif text-4xl italic ${PRINCIPLE_NUM_COLOR[idx % PRINCIPLE_NUM_COLOR.length]}`}
                  >
                    {principle.number}
                  </span>
                  <h4 className="mt-5 font-serif text-2xl font-normal text-[#F5F3EE]">
                    {principle.title}
                  </h4>
                  <p className="mt-3 font-sans text-sm font-light leading-relaxed text-[#B4B4BC]">
                    {principle.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
