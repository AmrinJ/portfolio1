import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader({ onComplete }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delay = prefersReduced ? 80 : 620;
    const timer = setTimeout(() => {
      setShow(false);
      onComplete?.();
    }, delay);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="editorial-loader"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[9990] flex flex-col items-center justify-center bg-obsidian text-pearl"
        >
          <div className="flex flex-col items-center gap-4 px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <span className="font-serif text-4xl italic tracking-tight text-gold md:text-5xl">
                AJ
              </span>
              <span className="h-5 w-px bg-pearl/25" />
              <span className="font-mono text-xs uppercase tracking-widest text-pearl/80">
                Amrin J
              </span>
            </motion.div>

            <div className="h-[1px] w-44 overflow-hidden bg-pearl/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gold"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
