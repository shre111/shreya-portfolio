'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/* ─── Animated section heading shared across sections ─── */
export function SectionHeading({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <div ref={ref} style={{ textAlign: 'center', marginBottom: '4rem' }}>
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        style={{
          display: 'inline-block',
          fontSize: '0.75rem',
          fontWeight: 700,
          letterSpacing: '0.15em',
          color: '#7c3aed',
          background: 'rgba(124,58,237,0.1)',
          border: '1px solid rgba(124,58,237,0.25)',
          padding: '4px 14px',
          borderRadius: 999,
          marginBottom: '1.25rem',
        }}
      >
        {label}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        style={{
          fontSize: 'clamp(2rem, 5vw, 3.25rem)',
          fontWeight: 800,
          letterSpacing: '-0.03em',
          lineHeight: 1.1,
          color: 'var(--text)',
          marginBottom: subtitle ? '1rem' : 0,
        }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.18 }}
          style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: 560, margin: '0 auto' }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

/* ─── Stats counter card ─── */
function StatCard({ value, label, delay }: { value: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="glass-card"
      style={{ padding: '1.5rem', textAlign: 'center', flex: 1, minWidth: 120 }}
    >
      <div
        className="gradient-text"
        style={{ fontSize: 'clamp(1.8rem,4vw,2.4rem)', fontWeight: 800, letterSpacing: '-0.03em' }}
      >
        {value}
      </div>
      <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 500, marginTop: 4 }}>
        {label}
      </div>
    </motion.div>
  );
}

/* ─── Animated word-reveal paragraph ─── */
function RevealText({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const words = text.split(' ');

  return (
    <p
      ref={ref}
      style={{
        fontSize: '1.05rem',
        lineHeight: 1.85,
        color: 'var(--text-muted)',
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0 6px',
      }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: delay + i * 0.022 }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}

/* ─── About section ─── */
export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-80px' });

  return (
    <section
      id="about"
      className="section-pad"
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Background accent */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '-10%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 clamp(1rem,5vw,2.5rem)' }}>
        <SectionHeading
          label="ABOUT ME"
          title={<><span className="gradient-text">Who I Am</span></>}
          subtitle="Engineer, builder, and AI enthusiast on a mission to make intelligent technology feel human."
        />

        <div
          ref={containerRef}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,420px), 1fr))',
            gap: '3rem',
            alignItems: 'center',
          }}
        >
          {/* ─── Left: text block ─── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <RevealText
              text="I'm a full-stack engineer with a deep passion for AI-powered applications. I specialise in bridging the gap between cutting-edge research and production-ready software — turning complex ML models into smooth, delightful user experiences."
              delay={0}
            />
            <RevealText
              text="My current focus is real-time voice cloning and talking-avatar generation. I've built an end-to-end pipeline that combines Seed-VC for voice conversion and SadTalker for facial animation, orchestrated by a Node.js server and driven by a React frontend."
              delay={0.1}
            />
            <RevealText
              text="When I'm not building AI pipelines, I explore generative art, experiment with diffusion models, and contribute to open-source projects. I care deeply about developer experience and clean, maintainable code."
              delay={0.2}
            />

            {/* Tech stack chips */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}
            >
              {['Python', 'TypeScript', 'React', 'Node.js', 'PyTorch', 'CUDA', 'FFmpeg', 'Next.js'].map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    padding: '4px 12px',
                    borderRadius: 999,
                    background: 'rgba(124,58,237,0.1)',
                    border: '1px solid rgba(124,58,237,0.2)',
                    color: '#a78bfa',
                    letterSpacing: '0.01em',
                  }}
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>

          {/* ─── Right: visual panel ─── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            {/* Avatar / illustration card */}
            <div
              className="glass-card"
              style={{
                padding: '2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Decorative gradient ring */}
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #7c3aed, #06b6d4, #ec4899)',
                  padding: 2,
                  flexShrink: 0,
                  animation: 'spin-slow 8s linear infinite',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    background: 'var(--bg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 28,
                  }}
                >
                  👩‍💻
                </div>
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.1rem', color: 'var(--text)' }}>Shreya Dantani</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>AI Full Stack Engineer</div>
                <div style={{ fontSize: '0.78rem', color: '#10b981', fontWeight: 600, marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
                  Open to opportunities
                </div>
              </div>
              {/* Shimmer overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)',
                  backgroundSize: '200% 100%',
                  animation: 'shimmer 3s linear infinite',
                  pointerEvents: 'none',
                }}
              />
            </div>

            {/* Stats row */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <StatCard value="3+"  label="Years experience"   delay={0.3} />
              <StatCard value="15+" label="Projects shipped"   delay={0.4} />
              <StatCard value="5+"  label="AI models deployed" delay={0.5} />
            </div>

            {/* Currently building card */}
            <motion.div
              className="glass-card"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.55 }}
              style={{ padding: '1.25rem 1.5rem' }}
            >
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: '0.08em', marginBottom: 8 }}>
                CURRENTLY BUILDING
              </div>
              <div style={{ fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>Seed-VC Avatar Pipeline</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Real-time voice cloning + AI talking-avatar generation
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 10, flexWrap: 'wrap' }}>
                {['Node.js', 'React', 'PyTorch', 'FFmpeg'].map((t) => (
                  <span key={t} style={{ fontSize: '0.72rem', padding: '2px 8px', borderRadius: 999, background: 'rgba(6,182,212,0.1)', color: '#22d3ee', border: '1px solid rgba(6,182,212,0.2)', fontWeight: 600 }}>{t}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
