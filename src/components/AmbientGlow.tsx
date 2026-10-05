import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';

export const AmbientGlow: React.FC = () => {
  const [isFinePointer, setIsFinePointer] = useState(false);
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // Silky smooth spring for low-latency trailing glow
  const smoothX = useSpring(mouseX, { damping: 28, stiffness: 220 });
  const smoothY = useSpring(mouseY, { damping: 28, stiffness: 220 });

  useEffect(() => {
    // Only enable mouse trail on devices with fine pointer (mouse / trackpad)
    const mediaQuery = window.matchMedia('(pointer: fine)');
    setIsFinePointer(mediaQuery.matches);

    const handlePointerMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    if (mediaQuery.matches) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none" aria-hidden="true">
      {/* Subtle top architectural spotlight glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[420px] bg-gradient-to-b from-white/[0.035] via-white/[0.01] to-transparent blur-3xl pointer-events-none" />

      {/* Interactive silky cursor follower (fine pointers only) */}
      {isFinePointer && (
        <motion.div
          className="pointer-events-none absolute -top-48 -left-48 w-96 h-96 rounded-full bg-radial from-white/[0.03] via-white/[0.008] to-transparent blur-2xl"
          style={{
            x: smoothX,
            y: smoothY,
          }}
        />
      )}
    </div>
  );
};
