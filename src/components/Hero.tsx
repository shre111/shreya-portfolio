'use client';

import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

/* ─── Floating badge card ─── */
function FloatingCard({
  children,
  style,
  delay = 0,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'absolute',
        ...style,
        animation: `float-slow ${4 + delay}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
        background: 'rgba(20,20,30,0.6)',
        border: '1px solid rgba(99,102,241,0.2)',
        backdropFilter: 'blur(10px)',
        borderRadius: 12,
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const orbX1 = useTransform(smoothX, [-1, 1], ['60px', '-60px']);
  const orbY1 = useTransform(smoothY, [-1, 1], ['60px', '-60px']);
  const orbX2 = useTransform(smoothX, [-1, 1], ['-40px', '40px']);
  const orbY2 = useTransform(smoothY, [-1, 1], ['-40px', '40px']);
  const cardX = useTransform(smoothX, [-1, 1], ['12px', '-12px']);
  const cardY = useTransform(smoothY, [-1, 1], ['8px', '-8px']);

  const handleMouse = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width * 2 - 1);
    mouseY.set((e.clientY - rect.top) / rect.height * 2 - 1);
  };

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  const easeOut = [0.22, 1, 0.36, 1] as [number, number, number, number];

  const item = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: easeOut },
    },
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouse}
      className="hero-bg"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        paddingTop: 64,
      }}
    >
      {/* ORBS */}
      <motion.div
        style={{
          x: orbX1,
          y: orbY1,
          position: 'absolute',
          top: '15%',
          left: '10%',
          width: 480,
          height: 480,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(99,102,241,0.35) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />
      <motion.div
        style={{
          x: orbX2,
          y: orbY2,
          position: 'absolute',
          bottom: '10%',
          right: '8%',
          width: 420,
          height: 420,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(34,211,238,0.3) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: '45%',
          left: '55%',
          width: 260,
          height: 260,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(244,114,182,0.25) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* CONTENT */}
      <div style={{ textAlign: 'center', zIndex: 10 }}>
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.h1
            variants={item}
            style={{
              fontSize: 'clamp(3rem, 8vw, 6rem)',
              fontWeight: 800,
              background:
                'linear-gradient(135deg, #6366f1, #22d3ee, #f472b6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Shreya Dantani
          </motion.h1>

          <motion.p
            variants={item}
            style={{
              marginTop: 12,
              color: '#cbd5f5',
              fontSize: '1.2rem',
            }}
          >
            AI Full Stack Engineer
          </motion.p>

          <motion.div
            variants={item}
            style={{
              marginTop: 30,
              display: 'flex',
              gap: 16,
              justifyContent: 'center',
            }}
          >
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow:
                  '0 0 30px rgba(99,102,241,0.6), 0 0 60px rgba(34,211,238,0.3)',
              }}
              style={{
                padding: '12px 28px',
                borderRadius: 999,
                background:
                  'linear-gradient(135deg, #6366f1, #22d3ee)',
                color: '#fff',
                fontWeight: 700,
                border: 'none',
              }}
            >
              View Work
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              style={{
                padding: '12px 28px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.05)',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              Contact Me
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}