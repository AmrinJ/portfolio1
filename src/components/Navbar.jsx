import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);

    if (!isHome) {
      navigate('/', { state: { scrollTo: id } });
      return;
    }

    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      const headerOffset = 78;
      const elementTop = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(0, elementTop - headerOffset),
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-pearl/12 bg-obsidian/95 backdrop-blur-xl py-3.5 shadow-lg shadow-black/10'
            : 'border-b border-pearl/10 bg-obsidian/75 backdrop-blur-md py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Logo / Initials */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Amrin J — Back to top"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-obsidian">
              <span className="font-serif text-base italic font-medium tracking-tight">
                {PROFILE.initials}
              </span>
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-serif text-base font-medium tracking-wide text-pearl">
                {PROFILE.name}
              </span>
              <span className="mt-0.5 font-sans text-[10px] uppercase tracking-[0.2em] text-pearl/60">
                UI/UX Designer
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = isHome
                ? activeSection === item.id
                : item.id === 'projects' && location.pathname.startsWith('/projects');

              return (
                <a
                  key={item.id}
                  href={`/#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
                    isActive
                      ? 'text-gold'
                      : 'text-pearl/75 hover:text-pearl'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-gold/10 px-4 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-gold transition-all duration-200 hover:bg-gold hover:text-obsidian"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-pearl/25 text-pearl md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-obsidian px-7 pb-10 pt-28 text-pearl md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = isHome && activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`/#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.3 }}
                    className="flex items-baseline justify-between border-b border-pearl/12 py-3.5"
                  >
                    <span
                      className={`font-serif text-4xl font-light ${
                        isActive ? 'text-gold italic' : 'text-pearl'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] text-gold/80">0{idx + 1}</span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="space-y-2 border-t border-pearl/12 pt-5">
              <p className="font-mono text-[10px] uppercase tracking-widest text-pearl/50">
                Email
              </p>
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="block font-sans text-sm font-normal text-gold underline underline-offset-4"
              >
                {PROFILE.contact.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
