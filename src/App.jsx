import { lazy, Suspense, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/motion/ScrollProgress';
import HomePage from './pages/HomePage';

const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));

function AppShell() {
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();

  return (
    <div className="relative min-h-screen bg-obsidian text-ink">
      <ScrollProgress />
      <Navbar activeSection={activeSection} />

      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-obsidian font-sans text-xs uppercase tracking-[0.2em] text-gold">
            Loading Case Study...
          </div>
        }
      >
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={<HomePage onActiveSectionChange={setActiveSection} />}
            />
            <Route path="/projects/:slug" element={<CaseStudyPage />} />
            <Route
              path="*"
              element={<HomePage onActiveSectionChange={setActiveSection} />}
            />
          </Routes>
        </AnimatePresence>
      </Suspense>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
