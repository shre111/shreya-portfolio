'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import Link from 'next/link';

/* Load the WebGL scene only on the client (no SSR) */
const Scene = dynamic(() => import('./Scene'), { ssr: false });

/* ─── Animated stat pill ─── */
function StatPill({
  value, label, delay,
}: {
  value: string; label: string; delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '0.6rem 1.2rem',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(124,58,237,0.2)',
        borderRadius: 12,
        backdropFilter: 'blur(8px)',
        minWidth: 80,
      }}
    >
      <span
        style={{
          fontSize: 'clamp(1.1rem,2.5vw,1.4rem)',
          fontWeight: 800,
          background: 'linear-gradient(135deg,#a78bfa,#22d3ee)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {value}
      </span>
      <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 500, marginTop: 2 }}>
        {label}
      </span>
    </motion.div>
  );
}

/* ─── Hero V2 ─── */
export default function HeroV2() {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: '#03020a',
        fontFamily: 'var(--font-geist-sans, system-ui, sans-serif)',
      }}
    >
      {/* ──── Full-screen 3-D canvas ────
            Forward wheel events so page scroll works over the canvas */}
      <div
        style={{ position: 'absolute', inset: 0 }}
        onWheel={(e) => window.scrollBy({ top: e.deltaY, behavior: 'auto' })}
      >
        <Scene />
      </div>

      {/* ──── 2-D overlay ──── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          pointerEvents: 'none', /* pass mouse events through to canvas */
        }}
      >
        {/* ── Top nav ── */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1.25rem clamp(1.25rem,4vw,2.5rem)',
            pointerEvents: 'auto',
          }}
        >
          {/* Logo */}
          <div style={{ fontWeight: 800, fontSize: '1rem', color: '#f1f5f9', letterSpacing: '-0.02em' }}>
            shreya<span style={{
              background: 'linear-gradient(135deg,#7c3aed,#06b6d4)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>.dev</span>
          </div>

          {/* Nav links */}
          <div style={{ display: 'flex', gap: '1.75rem', alignItems: 'center' }}>
            {['About', 'Skills', 'Projects', 'Contact'].map((label) => (
              <Link
                key={label}
                href={`/#${label.toLowerCase()}`}
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: '#94a3b8',
                  textDecoration: 'none',
                  cursor: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#a78bfa')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#94a3b8')}
              >
                {label}
              </Link>
            ))}
            <Link
              href="/"
              style={{
                fontSize: '0.8rem',
                fontWeight: 600,
                color: '#a78bfa',
                border: '1px solid rgba(124,58,237,0.35)',
                padding: '5px 14px',
                borderRadius: 999,
                textDecoration: 'none',
                cursor: 'none',
                background: 'rgba(124,58,237,0.08)',
              }}
            >
              ← Classic View
            </Link>
          </div>
        </motion.nav>

        {/* ── Spacer — canvas occupies most of the space ── */}
        <div style={{ flex: 1 }} />

        {/* ── Bottom HUD ── */}
        <div
          style={{
            padding: 'clamp(1rem,3vw,2rem) clamp(1.25rem,4vw,2.5rem)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            pointerEvents: 'auto',
          }}
        >
          {/* Role + availability */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.4 }} /* appear after particles fly in */
            style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}
          >
            <span
              style={{
                fontSize: 'clamp(0.9rem,2vw,1.1rem)',
                fontWeight: 600,
                color: '#94a3b8',
                letterSpacing: '0.04em',
              }}
            >
              AI Full Stack Engineer
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: '0.78rem',
                fontWeight: 600,
                color: '#10b981',
                background: 'rgba(16,185,129,0.1)',
                border: '1px solid rgba(16,185,129,0.25)',
                padding: '3px 12px',
                borderRadius: 999,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#10b981',
                  display: 'inline-block',
                  animation: 'pulse-ring 1.8s ease-out infinite',
                }}
              />
              Available for work
            </span>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 2.7 }}
            style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}
          >
            <StatPill value="3+"   label="Yrs Experience"  delay={2.7} />
            <StatPill value="15+"  label="Projects"        delay={2.8} />
            <StatPill value="5+"   label="AI Models"       delay={2.9} />
            <StatPill value="8 GB" label="VRAM Optimised"  delay={3.0} />
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 3.2 }}
            style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}
          >
            <Link
              href="/#projects"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '0.7rem 1.6rem',
                borderRadius: 999,
                background: 'linear-gradient(135deg,#7c3aed,#06b6d4)',
                color: '#fff',
                fontWeight: 700,
                fontSize: '0.9rem',
                textDecoration: 'none',
                cursor: 'none',
                boxShadow: '0 0 24px rgba(124,58,237,0.4)',
              }}
            >
              View Projects →
            </Link>
            <Link
              href="/#contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '0.7rem 1.6rem',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(124,58,237,0.25)',
                color: '#f1f5f9',
                fontWeight: 600,
                fontSize: '0.9rem',
                textDecoration: 'none',
                cursor: 'none',
                backdropFilter: 'blur(8px)',
              }}
            >
              Get in Touch
            </Link>
          </motion.div>

          {/* Hint text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 3.5 }}
            style={{
              fontSize: '0.72rem',
              color: '#64748b',
              fontWeight: 600,
              letterSpacing: '0.08em',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <span style={{ color: '#a78bfa' }}>✦</span>
            MOVE MOUSE — scatter particles
            <span style={{ color: '#334155' }}>·</span>
            DRAG — orbit scene
            <span style={{ color: '#a78bfa' }}>✦</span>
          </motion.p>
        </div>

        {/* ── Scroll-down indicator (centred, bottom) ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 4 }}
          style={{
            position: 'absolute',
            bottom: 28,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
            pointerEvents: 'none',
          }}
        >
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ fontSize: '0.65rem', color: '#7c3aed', letterSpacing: '0.14em', fontWeight: 700 }}
          >
            SCROLL DOWN
          </motion.span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: 22, height: 36, borderRadius: 14,
              border: '1.5px solid rgba(124,58,237,0.5)',
              display: 'flex', justifyContent: 'center', paddingTop: 6,
              background: 'rgba(124,58,237,0.06)',
            }}
          >
            <motion.div
              animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              style={{ width: 3, height: 7, borderRadius: 999, background: '#7c3aed' }}
            />
          </motion.div>
          <span style={{ fontSize: '0.6rem', color: '#475569', letterSpacing: '0.08em', fontWeight: 500 }}>
            Solar System ↓
          </span>
        </motion.div>

      </div>
    </div>
  );
}
