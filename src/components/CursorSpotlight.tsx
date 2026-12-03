import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export function CursorSpotlight() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  // Silky spring physics for the ambient gallery spotlight
  const glowX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.6 });
  const glowY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.6 });

  // Snappier spring for the precision outer ring
  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.25 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.25 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Large soft obsidian spotlight */}
      <motion.div
        style={{ x: glowX, y: glowY }}
        className="fixed top-0 left-0 -ml-[260px] -mt-[260px] w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(245,245,247,0.055)_0%,rgba(200,16,46,0.035)_38%,rgba(5,5,7,0)_72%)]"
      />

      {/* Subtle precision tracking ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed top-0 left-0 -ml-4 -mt-4 w-8 h-8 rounded-full border border-white/25 mix-blend-difference"
      />
    </div>
  );
}
