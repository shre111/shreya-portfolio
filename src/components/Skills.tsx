'use client';

import { useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { SectionHeading } from './About';

/* ─── Skill data ─── */
const SKILL_GROUPS = [
  {
    category: 'AI & Machine Learning',
    icon: '🧠',
    color: '#7c3aed',
    skills: [
      { name: 'PyTorch',          level: 90 },
      { name: 'Diffusion Models', level: 85 },
      { name: 'Voice Cloning',    level: 88 },
      { name: 'Computer Vision',  level: 80 },
      { name: 'NLP',              level: 75 },
    ],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    color: '#06b6d4',
    skills: [
      { name: 'React / Next.js',  level: 92 },
      { name: 'TypeScript',       level: 88 },
      { name: 'Framer Motion',    level: 85 },
      { name: 'Tailwind CSS',     level: 90 },
      { name: 'Three.js',         level: 65 },
    ],
  },
  {
    category: 'Backend & Infrastructure',
    icon: '⚙️',
    color: '#ec4899',
    skills: [
      { name: 'Node.js / Express', level: 90 },
      { name: 'Python / FastAPI',  level: 87 },
      { name: 'CUDA / GPU Opt.',   level: 78 },
      { name: 'FFmpeg',            level: 82 },
      { name: 'Docker',            level: 70 },
    ],
  },
];

/* ─── Animated skill bar ─── */
function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref} style={{ marginBottom: '0.85rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text)' }}>{name}</span>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}>{level}%</span>
      </div>
      <div
        style={{
          height: 6,
          borderRadius: 999,
          background: 'rgba(255,255,255,0.07)',
          overflow: 'hidden',
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
          style={{
            height: '100%',
            borderRadius: 999,
            background: `linear-gradient(90deg, ${color}cc, ${color})`,
            boxShadow: `0 0 8px ${color}66`,
          }}
        />
      </div>
    </div>
  );
}

/* ─── 3D tilt skill group card ─── */
function SkillCard({
  group,
  cardIndex,
}: {
  group: (typeof SKILL_GROUPS)[0];
  cardIndex: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  /* 3D tilt via mouse position relative to the card */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]),  { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 30 });
  const glare   = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 0.15]), { stiffness: 200, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width  - 0.5);
    mouseY.set((e.clientY - rect.top)  / rect.height - 0.5);
  };
  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: cardIndex * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 900 }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="glass-card"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        {/* Glare overlay */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            background: `linear-gradient(135deg, rgba(255,255,255,${glare.get()}) 0%, transparent 60%)`,
            pointerEvents: 'none',
          }}
        />

        <div style={{ padding: '1.75rem' }}>
          {/* Card header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: '1.5rem' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: `${group.color}20`,
                border: `1px solid ${group.color}40`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
              }}
            >
              {group.icon}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text)' }}>{group.category}</div>
              <div style={{ fontSize: '0.78rem', color: group.color, fontWeight: 600 }}>
                {group.skills.length} skills
              </div>
            </div>
          </div>

          {/* Skill bars */}
          {group.skills.map((skill, i) => (
            <SkillBar
              key={skill.name}
              name={skill.name}
              level={skill.level}
              color={group.color}
              delay={cardIndex * 0.1 + i * 0.08}
            />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Individual tech chip (icon + label) ─── */
const ALL_TECH = [
  { icon: '🐍', name: 'Python'    },
  { icon: '⚛️',  name: 'React'    },
  { icon: '🔷', name: 'TypeScript'},
  { icon: '🟢', name: 'Node.js'   },
  { icon: '🔥', name: 'PyTorch'   },
  { icon: '🎬', name: 'FFmpeg'    },
  { icon: '🐳', name: 'Docker'    },
  { icon: '▲',  name: 'Next.js'   },
  { icon: '🚀', name: 'FastAPI'   },
  { icon: '🎯', name: 'CUDA'      },
  { icon: '🎨', name: 'Tailwind'  },
  { icon: '🌊', name: 'Framer'    },
];

export default function Skills() {
  const chipsRef = useRef<HTMLDivElement>(null);
  const chipsInView = useInView(chipsRef, { once: true, margin: '-60px' });

  return (
    <section
      id="skills"
      className="section-pad"
      style={{ position: 'relative', overflow: 'hidden', background: 'var(--bg-secondary, var(--bg))' }}
    >
      {/* Background orb */}
      <div
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-5%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 clamp(1rem,5vw,2.5rem)' }}>
        <SectionHeading
          label="SKILLS"
          title={<>My <span className="gradient-text">Toolkit</span></>}
          subtitle="Technologies I work with to bring intelligent systems to life."
        />

        {/* 3-column card grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '1.5rem',
            marginBottom: '3.5rem',
          }}
        >
          {SKILL_GROUPS.map((g, i) => (
            <SkillCard key={g.category} group={g} cardIndex={i} />
          ))}
        </div>

        {/* Tech chips marquee row */}
        <div ref={chipsRef} style={{ textAlign: 'center' }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={chipsInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
            style={{ fontSize: '0.78rem', color: 'var(--text-muted)', letterSpacing: '0.1em', fontWeight: 600, marginBottom: '1.25rem' }}
          >
            AND MORE…
          </motion.p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
            {ALL_TECH.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={chipsInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                whileHover={{ scale: 1.1, y: -3 }}
                className="glass-card"
                style={{
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  cursor: 'none',
                }}
              >
                <span style={{ fontSize: 16 }}>{t.icon}</span>
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>{t.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
