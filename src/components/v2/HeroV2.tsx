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
        padding: '0.65rem 1.2rem',
        background: 'rgba(255,255,255,0.025)',
        border: '1px solid rgba(99,102,241,0.18)',
        borderRadius: 14,
        backdropFilter: 'blur(14px)',
        minWidth: 90,
        boxShadow: 'inset 0 0 12px rgba(99,102,241,0.05)',
      }}
    >
      <span
        style={{
          fontSize: 'clamp(1.1rem,2.5vw,1.35rem)',
          fontWeight: 800,
          background:
            'linear-gradient(135deg,#6366f1,#22d3ee)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontSize: '0.72rem',
          color: '#9aa4b2',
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
          'radial-gradient(circle at 25% 25%, rgba(99,102,241,0.06), transparent 40%), radial-gradient(circle at 80% 70%, rgba(34,211,238,0.05), transparent 40%), #020617',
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
                    color: '#9aa4b2',
                    textDecoration: 'none',
                    cursor: 'none',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={(e) =>
                    ((e.target as HTMLElement).style.color =
                      '#c7d2fe')
                  }
                  onMouseLeave={(e) =>
                    ((e.target as HTMLElement).style.color =
                      '#9aa4b2')
                  }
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
                border: '1px solid rgba(99,102,241,0.3)',
                padding: '5px 14px',
                borderRadius: 999,
                background: 'rgba(99,102,241,0.07)',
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
            <span style={{ color: '#9aa4b2' }}>
              AI Full Stack Engineer
            </span>

            <span
              style={{
                color: '#22c55e',
                background: 'rgba(34,197,94,0.08)',
                padding: '3px 10px',
                borderRadius: 999,
                fontSize: '0.75rem',
                border: '1px solid rgba(34,197,94,0.2)',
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
                  'linear-gradient(135deg,#6366f1,#4f46e5)',
                color: '#fff',
                fontWeight: 700,
                boxShadow:
                  '0 0 16px rgba(99,102,241,0.35)',
              }}
            >
              View Projects →
            </Link>

            <Link
              href="/#contact"
              style={{
                padding: '10px 22px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.035)',
                border: '1px solid rgba(99,102,241,0.2)',
                color: '#e2e8f0',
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