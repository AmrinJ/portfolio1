import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import SkillsSection from '../components/sections/SkillsSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import AchievementsSection from '../components/sections/AchievementsSection';
import TimelineSection from '../components/sections/TimelineSection';
import ContactSection from '../components/sections/ContactSection';
import { NAV_ITEMS } from '../data/portfolioData';

export default function HomePage({ onActiveSectionChange }) {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (targetId) {
      const timer = setTimeout(() => {
        if (targetId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(targetId);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 78;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  // Accurate scroll-position active section tracking
  useEffect(() => {
    const updateActiveSection = () => {
      const scrollMarker = window.scrollY + 140;
      const docBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

      if (docBottom) {
        onActiveSectionChange('contact');
        return;
      }

      let currentId = 'home';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.offsetTop <= scrollMarker) {
          currentId = item.id;
        }
      }
      onActiveSectionChange(currentId);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [onActiveSectionChange]);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <AchievementsSection />
      <TimelineSection />
      <ContactSection />
    </motion.main>
  );
}
