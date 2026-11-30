import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [cursorVariant, setCursorVariant] = useState('default');
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 420, mass: 0.4 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target?.closest?.('[data-cursor], a, button');
      if (target) {
        const label = target.getAttribute('data-cursor');
        if (label) {
          setCursorText(label);
          setCursorVariant('label');
        } else {
          setCursorText('');
          setCursorVariant('pointer');
        }
      } else {
        setCursorText('');
        setCursorVariant('default');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  const size = cursorVariant === 'label' ? 68 : cursorVariant === 'pointer' ? 36 : 24;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:flex items-center justify-center rounded-full mix-blend-difference"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        backgroundColor: cursorVariant === 'label' ? '#FFFFFF' : 'transparent',
        borderWidth: cursorVariant === 'label' ? 0 : 1.25,
        borderColor: 'rgba(255, 255, 255, 0.7)',
      }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
    >
      {cursorText ? (
        <span className="font-mono text-[9px] font-semibold uppercase tracking-widest text-obsidian">
          {cursorText}
        </span>
      ) : null}
    </motion.div>
  );
}
