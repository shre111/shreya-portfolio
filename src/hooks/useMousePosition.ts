'use client';

import { useEffect, useState } from 'react';

export interface MousePosition {
  x: number;
  y: number;
  /** Normalised –1 → +1 relative to viewport centre */
  nx: number;
  ny: number;
}

/**
 * Tracks raw mouse coordinates and their viewport-normalised equivalents.
 * `nx` / `ny` are useful for parallax effects: multiply by an offset to
 * push elements toward or away from the pointer.
 */
export function useMousePosition(): MousePosition {
  const [pos, setPos] = useState<MousePosition>({ x: 0, y: 0, nx: 0, ny: 0 });

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setPos({
        x: e.clientX,
        y: e.clientY,
        nx: (e.clientX / window.innerWidth  - 0.5) * 2,
        ny: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    };
    window.addEventListener('mousemove', handler, { passive: true });
    return () => window.removeEventListener('mousemove', handler);
  }, []);

  return pos;
}
