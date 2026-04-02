'use client';

import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Two-layer custom cursor:
 *  - a small sharp dot that follows the mouse exactly
 *  - a larger ring that lags behind with spring physics
 *
 * Mounted once at the root; hides the native OS cursor via `cursor: none`
 * on <body> (set in globals.css).
 */
export default function CursorEffect() {
  const dotX   = useMotionValue(-100);
  const dotY   = useMotionValue(-100);
  const ringX  = useSpring(dotX, { stiffness: 160, damping: 24, mass: 0.5 });
  const ringY  = useSpring(dotY, { stiffness: 160, damping: 24, mass: 0.5 });

  // Track whether the cursor is hovering a clickable element
  const isHovering = useRef(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
    };

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      isHovering.current = !!(
        target.closest('a, button, [role="button"], input, textarea, select, label')
      );
    };

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mouseover',  over, { passive: true });
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover',  over);
    };
  }, [dotX, dotY]);

  return (
    <>
      {/* Ring — lags behind */}
      <motion.div
        style={{
          position: 'fixed',
          left: ringX,
          top:  ringY,
          x: '-50%',
          y: '-50%',
          width:  32,
          height: 32,
          borderRadius: '50%',
          border: '1.5px solid rgba(124,58,237,0.7)',
          pointerEvents: 'none',
          zIndex: 99999,
          mixBlendMode: 'difference',
        }}
      />
      {/* Dot — precise */}
      <motion.div
        style={{
          position: 'fixed',
          left: dotX,
          top:  dotY,
          x: '-50%',
          y: '-50%',
          width:  6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: '#7c3aed',
          pointerEvents: 'none',
          zIndex: 99999,
        }}
      />
    </>
  );
}
