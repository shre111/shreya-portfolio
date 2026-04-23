'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import Link from 'next/link';

const Scene = dynamic(() => import('./Scene'), { ssr: false });

function StatPill({
  value,
  label,
  delay,
}: {
  value: string;
  label: string;
  delay: number;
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
        padding: '0.7rem 1.3rem',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(99,102,241,0.2)',
        borderRadius: 14,
        backdropFilter: 'blur(12px)',
        minWidth: 90,
        boxShadow: 'inset 0 0 20px rgba(99,102,241,0.05)',
      }}
    >
      <span
        style={{
          fontSize: 'clamp(1.1rem,2.5vw,1.4rem)',
          fontWeight: 800,
          background:
            'linear-gradient(135deg,#6366f1,#22d3ee,#f472b6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontSize: '0.72rem',
          color: '#94a3b8',
          fontWeight: 500,
          marginTop: 3,
        }}
      >
        {label}
      </span>
    </motion.div>
  );
}

export default function HeroV2() {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background:
          'radial-gradient(circle at 20% 20%, rgba(99,102,241,0.08), transparent 40%), #020617',
        fontFamily: 'var(--font-geist-sans, system-ui, sans-serif)',
      }}
    >
      {/* Canvas */}
      <div
        style={{ position: 'absolute', inset: 0 }}
        onWheel={(e) =>
          window.scrollBy({ top: e.deltaY, behavior: 'auto' })
        }
      >
        <Scene />
      </div>

      {/* Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          pointerEvents: 'none',
        }}
      >
        {/* NAV */}
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '1.25rem 2rem',
            pointerEvents: 'auto',
          }}
        >
          <div
            style={{
              fontWeight: 800,
              fontSize: '1rem',
              color: '#e2e8f0',
              letterSpacing: '-0.02em',
            }}
          >
            shreya
            <span
              style={{
                background:
                  'linear-gradient(135deg,#6366f1,#22d3ee)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              .dev
            </span>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['About', 'Skills', 'Projects', 'Contact'].map(
              (label) => (
                <Link
                  key={label}
                  href={`/#${label.toLowerCase()}`}
                  style={{
                    fontSize: '0.85rem',
                    color: '#94a3b8',
                    textDecoration: 'none',
                    cursor: 'none',
                    transition: 'all 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.target as HTMLElement;
                    el.style.color = '#6366f1';
                    el.style.textShadow =
                      '0 0 8px rgba(99,102,241,0.6)';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.target as HTMLElement;
                    el.style.color = '#94a3b8';
                    el.style.textShadow = 'none';
                  }}
                >
                  {label}
                </Link>
              )
            )}

            <Link
              href="/"
              style={{
                fontSize: '0.8rem',
                color: '#6366f1',
                border: '1px solid rgba(99,102,241,0.35)',
                padding: '5px 14px',
                borderRadius: 999,
                background: 'rgba(99,102,241,0.08)',
                backdropFilter: 'blur(6px)',
              }}
            >
              ← Classic
            </Link>
          </div>
        </motion.nav>

        <div style={{ flex: 1 }} />

        {/* BOTTOM */}
        <div
          style={{
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            pointerEvents: 'auto',
          }}
        >
          {/* Role */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4 }}
            style={{ display: 'flex', gap: 10 }}
          >
            <span style={{ color: '#94a3b8' }}>
              AI Full Stack Engineer
            </span>

            <span
              style={{
                color: '#22c55e',
                background:
                  'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.05))',
                padding: '3px 10px',
                borderRadius: 999,
                fontSize: '0.75rem',
                border: '1px solid rgba(34,197,94,0.25)',
              }}
            >
              ● Available
            </span>
          </motion.div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 12 }}>
            <StatPill value="3+" label="Experience" delay={2.7} />
            <StatPill value="15+" label="Projects" delay={2.8} />
            <StatPill value="5+" label="AI Models" delay={2.9} />
          </div>

          {/* CTA */}
          <div style={{ display: 'flex', gap: 12 }}>
            <Link
              href="/#projects"
              style={{
                padding: '10px 22px',
                borderRadius: 999,
                background:
                  'linear-gradient(135deg,#6366f1,#22d3ee)',
                color: '#fff',
                fontWeight: 700,
                boxShadow:
                  '0 0 20px rgba(99,102,241,0.5), inset 0 0 10px rgba(255,255,255,0.1)',
              }}
            >
              View Projects →
            </Link>

            <Link
              href="/#contact"
              style={{
                padding: '10px 22px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(99,102,241,0.25)',
                color: '#e2e8f0',
                backdropFilter: 'blur(8px)',
              }}
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}