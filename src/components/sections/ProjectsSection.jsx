import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import { Reveal } from '../motion/RevealText';

export default function ProjectsSection() {
  const [expandedProject, setExpandedProject] = useState('01');

  return (
    <section
      id="projects"
      className="border-t border-white/10 bg-[#151518] py-24 text-[#F5F3EE] lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="border-b border-white/10 pb-8">
          <Reveal>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#E2B75B]">
              03 — Selected Projects
            </p>
            <h2 className="max-w-3xl font-serif text-4xl font-light leading-[1.06] tracking-tight text-[#F5F3EE] sm:text-5xl">
              Work across <span className="italic text-[#E2B75B]">mobile apps</span>,{' '}
              <span className="italic text-[#DFA8A4]">responsive websites</span>, and{' '}
              <span className="italic text-[#B5A8DF]">product interfaces</span>.
            </h2>
          </Reveal>
        </div>

        <div className="divide-y divide-white/10">
          {PROJECTS.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            const isDetailsOpen = expandedProject === project.id;

            return (
              <Reveal key={project.id} delay={0.04}>
                <article className="grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-12 lg:gap-14 lg:py-20">
                  {/* Clean Project Image */}
                  <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="group block overflow-hidden rounded-lg bg-[#1D1D22]"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={project.image}
                          alt={`${project.title} — ${project.category}`}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      </div>
                    </Link>
                    <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[#8E8E98]">
                      <span>
                        {project.id} — {project.category}
                      </span>
                      <span>{project.tools.join(' · ')}</span>
                    </div>
                  </div>

                  {/* Narrative Column */}
                  <div
                    className={`flex flex-col justify-between ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    } lg:col-span-5`}
                  >
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E2B75B]">
                        {project.role}
                      </p>

                      <h3 className="mt-2 font-serif text-4xl font-light text-[#F5F3EE] sm:text-5xl">
                        {project.title}
                      </h3>

                      <p className="mt-4 font-sans text-sm font-light leading-[1.75] text-[#C4C4CC] sm:text-base">
                        {project.shortOverview}
                      </p>

                      <div className="mt-6 border-t border-white/10 pt-5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8E8E98]">
                            Project Notes
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedProject(isDetailsOpen ? null : project.id)
                            }
                            className="font-mono text-[11px] text-[#E2B75B] underline underline-offset-4 hover:text-[#F5F3EE]"
                          >
                            {isDetailsOpen ? 'Hide details' : 'Read details'}
                          </button>
                        </div>

                        <p className="mt-2.5 font-sans text-xs leading-relaxed text-[#B4B4BC]">
                          <strong className="font-medium text-[#F5F3EE]">Challenge: </strong>
                          {project.designChallenge}
                        </p>

                        {isDetailsOpen && (
                          <div className="mt-3 space-y-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#B4B4BC]">
                            <p>
                              <strong className="font-medium text-[#F5F3EE]">Approach: </strong>
                              {project.designApproach}
                            </p>
                            <ul className="space-y-1.5">
                              {project.uxDecisions.map((decision) => (
                                <li key={decision} className="flex items-start gap-2">
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E2B75B]" />
                                  <span>{decision}</span>
                                </li>
                              ))}
                            </ul>
                            <p className="border-l-2 border-[#E2B75B]/50 pl-3 text-[#D4D4DC]">
                              <strong className="font-medium text-[#E2B75B]">Outcome: </strong>
                              {project.finalOutcome}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#F5F3EE] px-6 py-3 font-sans text-xs font-medium uppercase tracking-[0.14em] text-[#111113] transition-colors hover:bg-[#E2B75B]"
                      >
                        <span>View Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>

                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link py-2 font-sans text-xs uppercase tracking-[0.14em] text-[#D4D4DC] hover:text-[#E2B75B]"
                      >
                        <span>{project.externalLabel}</span>
                        <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
