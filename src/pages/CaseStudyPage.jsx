import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Reveal } from '../components/motion/RevealText';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = PROJECTS[projectIndex] || PROJECTS[0];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];
  const { caseStudy } = project;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  return (
    <motion.main
      key={project.slug}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-[#111113] pt-28 pb-24 text-[#F5F3EE]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Back & External Link */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <button
            type="button"
            onClick={() => navigate('/', { state: { scrollTo: 'projects' } })}
            className="inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.16em] text-[#B4B4BC] transition-colors hover:text-[#E2B75B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Projects
          </button>

          <a
            href={project.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#E2B75B] px-4 py-2 font-sans text-xs font-semibold text-[#111113] transition-colors hover:bg-[#F5F3EE]"
          >
            {project.externalLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Header */}
        <header className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#E2B75B]">
              {project.id} · {project.category}
            </span>
            <h1 className="mt-3 font-serif text-5xl font-light leading-[1.04] tracking-tight text-[#F5F3EE] sm:text-6xl lg:text-7xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl font-sans text-base font-light leading-relaxed text-[#C4C4CC] sm:text-lg">
              {caseStudy.overview}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 border-t-2 border-[#E2B75B] bg-[#19191D] p-6 lg:col-span-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E98]">Role</p>
              <p className="mt-1 font-sans text-sm font-medium text-[#F5F3EE]">{project.role}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E98]">Tools</p>
              <p className="mt-1 font-sans text-sm font-medium text-[#E2B75B]">
                {project.tools.join(', ')}
              </p>
            </div>
            <div className="col-span-2 border-t border-white/10 pt-4">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E98]">Link</p>
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 font-sans text-xs text-[#F5F3EE] underline underline-offset-4 hover:text-[#E2B75B]"
              >
                {project.externalUrl}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </header>

        {/* Hero Visual */}
        <Reveal delay={0.08}>
          <div className="mt-12 aspect-[16/9] max-h-[540px] w-full overflow-hidden rounded-lg bg-[#1A1A1E]">
            <img
              src={project.image}
              alt={`${project.title} showcase`}
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        {/* Overview, Problem, Challenge */}
        <section className="mt-20 grid grid-cols-1 gap-10 border-t border-white/10 pt-14 md:grid-cols-3">
          <Reveal>
            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#E2B75B]">
                01 · Overview
              </span>
              <h2 className="font-serif text-3xl font-normal text-[#F5F3EE]">Project Overview</h2>
              <p className="font-sans text-sm font-light leading-relaxed text-[#B4B4BC]">
                {caseStudy.overview}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#DFA8A4]">
                02 · Problem
              </span>
              <h2 className="font-serif text-3xl font-normal text-[#F5F3EE]">Problem Statement</h2>
              <p className="font-sans text-sm font-light leading-relaxed text-[#B4B4BC]">
                {caseStudy.problemStatement}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#95B89C]">
                03 · Challenge
              </span>
              <h2 className="font-serif text-3xl font-normal text-[#F5F3EE]">Design Challenge</h2>
              <p className="font-sans text-sm font-light leading-relaxed text-[#B4B4BC]">
                {caseStudy.designChallenge}
              </p>
            </div>
          </Reveal>
        </section>

        {/* Target Users & Goals */}
        <section className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          <Reveal>
            <div className="h-full border-t-2 border-[#DFA8A4] bg-[#19191D] p-8">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#DFA8A4]">
                04 · Target Users
              </span>
              <h3 className="mt-2 font-serif text-3xl font-normal text-[#F5F3EE]">Who It&apos;s For</h3>
              <ul className="mt-5 space-y-3">
                {caseStudy.targetUsers.map((user) => (
                  <li
                    key={user}
                    className="flex items-start gap-3 font-sans text-sm font-light leading-relaxed text-[#C4C4CC]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#DFA8A4]" />
                    <span>{user}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="h-full border-t-2 border-[#95B89C] bg-[#19191D] p-8">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#95B89C]">
                05 · Design Goals
              </span>
              <h3 className="mt-2 font-serif text-3xl font-normal text-[#F5F3EE]">What I Aimed For</h3>
              <ul className="mt-5 space-y-3">
                {caseStudy.designGoals.map((goal) => (
                  <li
                    key={goal}
                    className="flex items-start gap-3 font-sans text-sm font-light leading-relaxed text-[#C4C4CC]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#95B89C]" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        {/* User Flow */}
        <section className="mt-20 border-t border-white/10 pt-14">
          <Reveal>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#E2B75B]">
              06 · User Flow
            </span>
            <h2 className="mt-2 font-serif text-4xl font-light text-[#F5F3EE]">Step-by-Step Flow</h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {caseStudy.userFlow.map((node, idx) => (
              <Reveal key={node.step} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between bg-[#19191D] p-5">
                  <div>
                    <span className="font-mono text-xs text-[#E2B75B]">{node.step}</span>
                    <h3 className="mt-3 font-serif text-2xl font-normal text-[#F5F3EE]">
                      {node.title}
                    </h3>
                  </div>
                  <p className="mt-2 font-sans text-xs font-light leading-relaxed text-[#B4B4BC]">
                    {node.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Wireframes & Visuals */}
        <section className="mt-20 border-t border-white/10 pt-14">
          <Reveal>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#B5A8DF]">
              07 · Wireframes
            </span>
            <h2 className="mt-2 font-serif text-4xl font-light text-[#F5F3EE]">Layout Structure</h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {caseStudy.wireframeNotes.map((wf, idx) => (
              <Reveal key={wf.screen} delay={idx * 0.05}>
                <div className="p-7">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E98]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-normal text-[#F5F3EE]">
                    {wf.screen}
                  </h3>
                  <p className="mt-2 font-sans text-sm font-light leading-relaxed text-[#B4B4BC]">
                    {wf.focus}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Visual Exploration */}
        <section className="mt-20 border-t border-white/10 pt-14">
          <Reveal>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#E2B75B]">
              08 · Visual Exploration
            </span>
            <h2 className="mt-2 font-serif text-4xl font-light text-[#F5F3EE]">
              Colors &amp; Typography
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-8 bg-[#19191D] p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E98]">
                Palette
              </p>
              <div className="mt-4 grid grid-cols-4 gap-3">
                {caseStudy.visualExploration.palette.map((hex) => (
                  <div key={hex} className="space-y-1.5">
                    <div
                      className="h-14 border border-white/15"
                      style={{ backgroundColor: hex }}
                    />
                    <p className="font-mono text-[10px] text-[#B4B4BC]">{hex}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-4 lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E98]">
                  Typography
                </p>
                <p className="mt-1 font-serif text-2xl text-[#F5F3EE]">
                  {caseStudy.visualExploration.typography}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#8E8E98]">
                  Notes
                </p>
                <p className="mt-1 font-sans text-sm font-light leading-relaxed text-[#B4B4BC]">
                  {caseStudy.visualExploration.rationale}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Final Screens */}
        <section className="mt-20 border-t border-white/10 pt-14">
          <Reveal>
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#DFA8A4]">
              09 · Final Screens
            </span>
            <h2 className="mt-2 font-serif text-4xl font-light text-[#F5F3EE]">
              Key Screen Highlights
            </h2>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {caseStudy.finalScreens.map((screen, idx) => (
              <div key={screen.title} className="bg-[#19191D] p-6">
                <span className="font-mono text-[10px] text-[#E2B75B]">0{idx + 1}</span>
                <h3 className="mt-2 font-serif text-2xl font-normal text-[#F5F3EE]">
                  {screen.title}
                </h3>
                <p className="mt-2 font-sans text-xs font-light leading-relaxed text-[#B4B4BC]">
                  {screen.caption}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactions & Learnings */}
        <section className="mt-20 grid grid-cols-1 gap-8 border-t border-white/10 pt-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="h-full bg-[#19191D] p-8">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#95B89C]">
                10 · Interactions
              </span>
              <h3 className="mt-2 font-serif text-3xl font-normal text-[#F5F3EE]">
                Interaction Details
              </h3>
              <ul className="mt-5 space-y-3">
                {caseStudy.interactionDetails.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-3 font-sans text-sm font-light leading-relaxed text-[#C4C4CC]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#95B89C]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full bg-[#19191D] p-8">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#E2B75B]">
                11 · Learnings
              </span>
              <h3 className="mt-2 font-serif text-3xl font-normal text-[#F5F3EE]">
                What I Learned
              </h3>
              <p className="mt-5 font-sans text-sm font-light leading-relaxed text-[#C4C4CC]">
                {caseStudy.learningsAndImprovements}
              </p>
            </div>
          </div>
        </section>

        {/* Next Project */}
        <section className="mt-20 border-t border-white/10 pt-12">
          <div className="flex flex-col items-start justify-between gap-6 bg-[#19191D] p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#E2B75B]">
                Next Project · {nextProject.id}
              </span>
              <h2 className="mt-2 font-serif text-3xl font-light text-[#F5F3EE] sm:text-4xl">
                {nextProject.title}
              </h2>
              <p className="mt-1 font-sans text-sm font-light text-[#A1A1AA]">
                {nextProject.category}
              </p>
            </div>

            <Link
              to={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#E2B75B] px-6 py-3.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#111113] transition-colors hover:bg-[#F5F3EE]"
            >
              <span>Next Case Study</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </motion.main>
  );
}
