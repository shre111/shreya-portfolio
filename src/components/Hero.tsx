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
      }}
      className="glass-card"
    >
      {children}
    </motion.div>
  );
}

/* ─── Hero section ─── */
export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  /* Mouse-based parallax */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  /* Transform ranges: elements shift slightly opposite to the cursor */
  const orbX1 = useTransform(smoothX, [-1, 1], ['60px', '-60px']);
  const orbY1 = useTransform(smoothY, [-1, 1], ['60px', '-60px']);
  const orbX2 = useTransform(smoothX, [-1, 1], ['-40px', '40px']);
  const orbY2 = useTransform(smoothY, [-1, 1], ['-40px', '40px']);
  const cardX = useTransform(smoothX, [-1, 1], ['12px', '-12px']);
  const cardY = useTransform(smoothY, [-1, 1], ['8px', '-8px']);

  const handleMouse = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width  * 2 - 1);
    mouseY.set((e.clientY - rect.top)  / rect.height * 2 - 1);
  };

  /* Text stagger variants */
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };
  const easeOut = [0.22, 1, 0.36, 1] as [number, number, number, number];
  const item = {
    hidden: { opacity: 0, y: 24 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouse}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        paddingTop: 64, /* account for navbar */
      }}
      className="hero-bg"
    >
      {/* ─── Ambient orbs ─── */}
      <motion.div
        style={{
          x: orbX1, y: orbY1,
          position: 'absolute', top: '15%', left: '10%',
          width: 480, height: 480,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.35) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />
      <motion.div
        style={{
          x: orbX2, y: orbY2,
          position: 'absolute', bottom: '10%', right: '8%',
          width: 420, height: 420,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.25) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute', top: '45%', left: '55%',
          width: 260, height: 260,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(236,72,153,0.2) 0%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }}
      />

      {/* ─── Grid mesh overlay ─── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(124,58,237,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,0.06) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
        }}
      />

      {/* ─── Floating badge cards (parallax layer) ─── */}
      <motion.div
        style={{
          x: cardX, y: cardY,
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
      >
        {/* Voice cloning badge */}
        <FloatingCard
          delay={0.3}
          style={{ top: '20%', right: '12%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <span style={{ fontSize: 20 }}>🎙️</span>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500 }}>Voice Cloning</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text)', fontWeight: 700 }}>Seed-VC</div>
          </div>
        </FloatingCard>

        {/* GPU badge */}
        <FloatingCard
          delay={0.6}
          style={{ top: '55%', right: '6%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <span style={{ fontSize: 20 }}>⚡</span>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500 }}>CUDA 12.7</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text)', fontWeight: 700 }}>RTX 4060</div>
          </div>
        </FloatingCard>

        {/* AI avatar badge */}
        <FloatingCard
          delay={0.9}
          style={{ bottom: '22%', left: '8%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <span style={{ fontSize: 20 }}>🤖</span>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500 }}>Talking Avatar</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text)', fontWeight: 700 }}>SadTalker</div>
          </div>
        </FloatingCard>

        {/* Stack badge */}
        <FloatingCard
          delay={1.1}
          style={{ top: '28%', left: '6%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <span style={{ fontSize: 20 }}>🧠</span>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500 }}>Model</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text)', fontWeight: 700 }}>PyTorch 2.x</div>
          </div>
        </FloatingCard>
      </motion.div>

      {/* ─── Main content ─── */}
      <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 1.5rem', maxWidth: 780 }}>
        {/* Pill badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 16px',
            borderRadius: 999,
            marginBottom: '1.75rem',
            fontSize: '0.8rem',
            fontWeight: 600,
            color: '#a78bfa',
            border: '1px solid rgba(124,58,237,0.3)',
            background: 'rgba(124,58,237,0.1)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#10b981',
              animation: 'pulse-ring 1.8s ease-out infinite',
              display: 'inline-block',
            }}
          />
          Available for work
        </motion.div>

        {/* Name */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            style={{ fontSize: 'clamp(0.9rem,2vw,1.05rem)', color: 'var(--text-muted)', fontWeight: 500, marginBottom: '0.5rem', letterSpacing: '0.08em' }}
          >
            Hi, I&apos;m
          </motion.p>
          <motion.h1
            variants={item}
            style={{
              fontSize: 'clamp(2.8rem, 8vw, 6rem)',
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              marginBottom: '0.5rem',
            }}
          >
            <span className="gradient-text">Shreya</span>{' '}
            <span style={{ color: 'var(--text)' }}>Dantani</span>
          </motion.h1>

          <motion.div
            variants={item}
            style={{
              fontSize: 'clamp(1.1rem, 3vw, 1.5rem)',
              fontWeight: 600,
              color: 'var(--text-muted)',
              marginBottom: '1.5rem',
              letterSpacing: '-0.01em',
            }}
          >
            AI Full Stack Engineer
          </motion.div>

          <motion.p
            variants={item}
            style={{
              maxWidth: 560,
              margin: '0 auto 2.5rem',
              fontSize: 'clamp(0.9rem, 2vw, 1.05rem)',
              lineHeight: 1.75,
              color: 'var(--text-muted)',
            }}
          >
            Building intelligent, immersive experiences — from real-time voice cloning
            to AI-animated talking avatars. I bridge the gap between research and
            production-ready software.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}
          >
            <motion.button
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.04, boxShadow: '0 0 32px rgba(124,58,237,0.5)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '0.85rem 2rem',
                borderRadius: 999,
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                color: '#fff',
                fontWeight: 700,
                fontSize: '0.95rem',
                border: 'none',
                cursor: 'none',
                letterSpacing: '-0.01em',
              }}
            >
              View My Work
            </motion.button>
            <motion.button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '0.85rem 2rem',
                borderRadius: 999,
                background: 'var(--bg-card)',
                color: 'var(--text)',
                fontWeight: 600,
                fontSize: '0.95rem',
                border: '1px solid var(--glass-border)',
                cursor: 'none',
                backdropFilter: 'blur(8px)',
              }}
            >
              Get In Touch
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* ─── Scroll indicator ─── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{
          position: 'absolute',
          bottom: 36,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 6,
        }}
      >
        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', fontWeight: 500 }}>SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          style={{
            width: 20,
            height: 32,
            borderRadius: 12,
            border: '1.5px solid var(--glass-border)',
            display: 'flex',
            justifyContent: 'center',
            paddingTop: 5,
          }}
        >
          <motion.div
            animate={{ y: [0, 10, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            style={{
              width: 3,
              height: 6,
              borderRadius: 999,
              background: '#7c3aed',
            }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
