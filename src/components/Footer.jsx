import { ArrowUp, ArrowUpRight, Github, Globe, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#111113] text-[#F5F3EE]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl italic font-light leading-snug text-[#F5F3EE] sm:text-4xl">
              &ldquo;{PROFILE.footer.quote}&rdquo;
            </h2>
            <p className="mt-3 font-sans text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
              {PROFILE.footer.roleLine}
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-sans text-[11px] uppercase tracking-[0.16em] text-[#F5F3EE] transition-colors hover:border-[#E2B75B] hover:text-[#E2B75B]"
            >
              Back to Top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>

            <div className="flex flex-wrap items-center gap-6 text-xs text-[#B4B4BC]">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#E2B75B]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Email</span>
              </a>
              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#E2B75B]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={PROFILE.contact.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#E2B75B]"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>Portfolio</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 font-sans text-xs text-[#7A7A85] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          <p>Kongu Engineering College · B.E. Computer Science and Design</p>
        </div>
      </div>
    </footer>
  );
}
