'use client';

import { useRef } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { SectionHeading } from './About';

/* ─── Project data ─── */
const PROJECTS = [
  {
    title: 'Seed-VC Avatar Pipeline',
    description:
      'End-to-end AI pipeline: voice cloning with Seed-VC + facial animation with SadTalker, orchestrated by a Node.js/Express server and driven by a drag-and-drop React UI.',
    tags: ['Node.js', 'React', 'PyTorch', 'SadTalker', 'FFmpeg', 'CUDA'],
    emoji: '🎭',
    gradient: 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)',
    github: 'https://github.com/shre111/seed-vc-pipeline',
    featured: true,
    stat: { value: '8 GB', label: 'VRAM Usage' },
  },
  {
    title: 'Voice Cloning Engine',
    description:
      'Zero-shot voice conversion using diffusion-based Seed-VC. Converts any source audio into a target voice timbre with high naturalness and speaker similarity.',
    tags: ['Python', 'Diffusion', 'Seed-VC', 'CUDA', 'fp16'],
    emoji: '🎙️',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #6366f1 100%)',
    github: 'https://github.com/shre111/seed-vc-pipeline',
    featured: false,
    stat: { value: '<2s', label: 'Inference Time' },
  },
  {
    title: 'Talking Avatar Generator',
    description:
      'Animates a static portrait using SadTalker (CVPR 2023). Takes cloned audio + face image → outputs a lip-synced, head-pose-varied video via FFmpeg post-processing.',
    tags: ['SadTalker', 'Python', 'FFmpeg', 'libx264', 'Face3D'],
    emoji: '🤖',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #7c3aed 100%)',
    github: 'https://github.com/shre111/seed-vc-pipeline',
    featured: false,
    stat: { value: '25 fps', label: 'Output Video' },
  },
  {
    title: 'AI Portfolio Site',
    description:
      'This very site — built with Next.js 16 App Router, Framer Motion 12, Tailwind v4, and a custom cursor + parallax system. Dark/light mode with no flash.',
    tags: ['Next.js', 'TypeScript', 'Framer Motion', 'Tailwind v4'],
    emoji: '✨',
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)',
    github: 'https://github.com/shre111',
    featured: false,
    stat: { value: '100', label: 'Lighthouse Score' },
  },
];

/* ─── Single project card with 3D tilt ─── */
function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[0];
  index: number;
}) {
  const ref     = useRef<HTMLDivElement>(null);
  const inView  = useInView(ref, { once: true, margin: '-60px' });
  const mouseX  = useMotionValue(0);
  const mouseY  = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 220, damping: 28 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), { stiffness: 220, damping: 28 });
  const shine   = useTransform(mouseX, [-0.5, 0.5], ['rgba(255,255,255,0)', 'rgba(255,255,255,0.06)']);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width  - 0.5);
    mouseY.set((e.clientY - rect.top)  / rect.height - 0.5);
  };
  const onLeave = () => { mouseX.set(0); mouseY.set(0); };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          position: 'relative',
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.25 }}
        className="glass-card"
      >
        {/* Shine overlay */}
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: 'inherit',
            background: shine,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Featured badge */}
        {project.featured && (
          <div
            style={{
              position: 'absolute',
              top: 12,
              right: 12,
              fontSize: '0.68rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              padding: '3px 10px',
              borderRadius: 999,
              background: 'linear-gradient(90deg, #7c3aed, #06b6d4)',
              color: '#fff',
              zIndex: 2,
            }}
          >
            FEATURED
          </div>
        )}

        {/* Preview banner */}
        <div
          style={{
            height: 140,
            background: project.gradient,
            borderRadius: '1rem 1rem 0 0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 52,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {project.emoji}
          {/* Grid mesh inside banner */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          {/* Stat badge */}
          <div
            style={{
              position: 'absolute',
              bottom: 10,
              right: 12,
              background: 'rgba(0,0,0,0.45)',
              backdropFilter: 'blur(8px)',
              borderRadius: 8,
              padding: '4px 10px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#fff' }}>{project.stat.value}</div>
            <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>{project.stat.label}</div>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '1.5rem', position: 'relative', zIndex: 2 }}>
          <h3
            style={{
              fontSize: '1.1rem',
              fontWeight: 700,
              color: 'var(--text)',
              marginBottom: '0.6rem',
              letterSpacing: '-0.02em',
            }}
          >
            {project.title}
          </h3>
          <p
            style={{
              fontSize: '0.875rem',
              color: 'var(--text-muted)',
              lineHeight: 1.7,
              marginBottom: '1.25rem',
            }}
          >
            {project.description}
          </p>

          {/* Tech tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: '1.25rem' }}>
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  padding: '3px 10px',
                  borderRadius: 999,
                  background: 'rgba(124,58,237,0.1)',
                  border: '1px solid rgba(124,58,237,0.2)',
                  color: '#a78bfa',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 10 }}>
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(124,58,237,0.4)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '0.55rem 1.1rem',
                borderRadius: 999,
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                color: '#fff',
                fontSize: '0.8rem',
                fontWeight: 700,
                textDecoration: 'none',
                cursor: 'none',
              }}
            >
              <GitHubIcon /> GitHub
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Mini GitHub icon ─── */
const GitHubIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
  </svg>
);

/* ─── Projects section ─── */
export default function Projects() {
  return (
    <section id="projects" className="section-pad" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background accent */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '-8%',
          width: 450,
          height: 450,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(236,72,153,0.07) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 clamp(1rem,5vw,2.5rem)' }}>
        <SectionHeading
          label="PROJECTS"
          title={<>What I've <span className="gradient-text">Built</span></>}
          subtitle="A selection of projects that showcase my passion for AI and full-stack engineering."
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 320px), 1fr))',
            gap: '1.5rem',
          }}
        >
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        {/* More on GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{ textAlign: 'center', marginTop: '3.5rem' }}
        >
          <motion.a
            href="https://github.com/shre111"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '0.85rem 2rem',
              borderRadius: 999,
              background: 'var(--bg-card)',
              border: '1px solid var(--glass-border)',
              color: 'var(--text)',
              fontWeight: 600,
              fontSize: '0.95rem',
              textDecoration: 'none',
              backdropFilter: 'blur(8px)',
              cursor: 'none',
            }}
          >
            <GitHubIcon /> View All on GitHub ↗
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
