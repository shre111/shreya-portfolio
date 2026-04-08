'use client';

import dynamic from 'next/dynamic';
import { useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion, AnimatePresence } from 'framer-motion';
import SolarSystem, { PlanetData, PLANETS } from './SolarSystem';

/* ─── Animated skill bar (2-D overlay) ─── */
function SkillBar({ skill, color }: { skill: number; color: string }) {
  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
        <span style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600 }}>Proficiency</span>
        <span style={{ fontSize: '0.78rem', color, fontWeight: 700 }}>{skill}%</span>
      </div>
      <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.06)' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill}%` }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] }}
          style={{
            height: '100%', borderRadius: 999,
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            boxShadow: `0 0 10px ${color}66`,
          }}
        />
      </div>
    </div>
  );
}

/* ─── Planet detail panel that slides in from the right ─── */
function DetailPanel({
  planet,
  onClose,
}: {
  planet: PlanetData | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {planet && (
        <motion.div
          key={planet.name}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{   opacity: 0, x: 40 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            top: '50%',
            right: 'clamp(1rem,4vw,2.5rem)',
            transform: 'translateY(-50%)',
            width: 'min(300px, 85vw)',
            background: 'rgba(3,2,10,0.85)',
            backdropFilter: 'blur(20px)',
            border: `1px solid ${planet.color}33`,
            borderRadius: 16,
            padding: '1.5rem',
            zIndex: 20,
            pointerEvents: 'auto',
          }}
        >
          {/* Close */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: 12, right: 12,
              background: 'rgba(255,255,255,0.06)', border: 'none',
              borderRadius: '50%', width: 28, height: 28,
              color: '#94a3b8', cursor: 'none', fontSize: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            ✕
          </button>

          {/* Planet colour dot + name */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1rem' }}>
            <div style={{
              width: 14, height: 14, borderRadius: '50%',
              background: planet.color,
              boxShadow: `0 0 12px ${planet.glowColor}`,
              flexShrink: 0,
            }} />
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.15rem', color: '#f1f5f9', letterSpacing: '-0.02em' }}>
                {planet.name}
              </div>
              <div style={{ fontSize: '0.75rem', color: planet.color, fontWeight: 600, marginTop: 1 }}>
                {planet.category}
              </div>
            </div>
          </div>

          {/* Skill bar */}
          <SkillBar skill={planet.skill} color={planet.color} />

          {/* Description */}
          <p style={{
            fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.7,
            marginTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: '1rem',
          }}>
            {planet.description}
          </p>

          {/* Orbit info */}
          <div style={{
            marginTop: '1rem', display: 'flex', gap: 8, flexWrap: 'wrap',
          }}>
            {[
              { label: 'Orbit', value: `${planet.orbitRadius.toFixed(1)} AU` },
              { label: 'Speed', value: `${(planet.speed * 100).toFixed(0)}%` },
            ].map(({ label, value }) => (
              <div key={label} style={{
                flex: 1, padding: '6px 10px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 8, textAlign: 'center',
              }}>
                <div style={{ fontSize: '0.68rem', color: '#475569', fontWeight: 600 }}>{label}</div>
                <div style={{ fontSize: '0.88rem', color: '#e2e8f0', fontWeight: 700, marginTop: 2 }}>{value}</div>
              </div>
            ))}
          </div>

          <p style={{ fontSize: '0.7rem', color: '#334155', marginTop: '1rem', textAlign: 'center' }}>
            Click the planet again to deselect
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Planet legend row (bottom) ─── */
function PlanetLegend({
  selected,
  onSelect,
}: {
  selected: PlanetData | null;
  onSelect: (p: PlanetData | null) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      style={{
        position: 'absolute',
        bottom: 'clamp(1rem,3vw,2rem)',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '0.5rem',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: '0.6rem 1rem',
        background: 'rgba(3,2,10,0.7)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: 999,
        zIndex: 20,
        pointerEvents: 'auto',
        maxWidth: '90vw',
      }}
    >
      {PLANETS.map((p) => (
        <motion.button
          key={p.name}
          onClick={() => onSelect(selected?.name === p.name ? null : p)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '4px 12px', borderRadius: 999, border: 'none', cursor: 'none',
            background: selected?.name === p.name
              ? `${p.color}22`
              : 'rgba(255,255,255,0.04)',
            outline: selected?.name === p.name
              ? `1px solid ${p.color}66`
              : '1px solid transparent',
            transition: 'background 0.2s, outline 0.2s',
          }}
        >
          <span style={{
            width: 8, height: 8, borderRadius: '50%',
            background: p.color,
            boxShadow: `0 0 6px ${p.glowColor}`,
            flexShrink: 0,
          }} />
          <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#e2e8f0', whiteSpace: 'nowrap' }}>
            {p.name}
          </span>
        </motion.button>
      ))}
    </motion.div>
  );
}

/* ─── Skills V2 section ─── */
export default function SkillsV2() {
  const [selected, setSelected] = useState<PlanetData | null>(null);

  return (
    <section
      id="skills-3d"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: '#03020a',
      }}
    >
      {/* ── Section title (top-left) ── */}
      <motion.div
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{
          position: 'absolute',
          top: 'clamp(1.25rem,3vw,2rem)',
          left: 'clamp(1.25rem,4vw,2.5rem)',
          zIndex: 20,
          pointerEvents: 'none',
        }}
      >
        <div style={{
          fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.15em',
          color: '#7c3aed', marginBottom: 6,
          background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)',
          padding: '3px 12px', borderRadius: 999, display: 'inline-block',
        }}>
          SKILLS
        </div>
        <h2 style={{
          fontSize: 'clamp(1.6rem,4vw,2.5rem)', fontWeight: 800,
          color: '#f1f5f9', letterSpacing: '-0.03em', lineHeight: 1.1,
          margin: 0,
        }}>
          My Solar<br />
          <span style={{
            background: 'linear-gradient(135deg,#7c3aed,#06b6d4)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            System
          </span>
        </h2>
        <p style={{ fontSize: '0.78rem', color: '#475569', marginTop: 6, fontWeight: 500 }}>
          Click planet to explore · Drag to orbit
        </p>
      </motion.div>

      {/* ── 3-D Canvas ──
            Wheel events are NOT intercepted (enableZoom=false) so the
            page scrolls naturally when the user rolls over this section. */}
      <div
        style={{ position: 'absolute', inset: 0 }}
        /* Forward wheel to window so the page can scroll */
        onWheel={(e) => window.scrollBy({ top: e.deltaY, behavior: 'auto' })}
      >
        <Canvas
          camera={{ position: [0, 10, 16], fov: 52 }}
          gl={{ antialias: true, alpha: false }}
          style={{ width: '100%', height: '100%', cursor: 'none' }}
          dpr={[1, 1.5]}
        >
          <color attach="background" args={['#03020a']} />

          <SolarSystem
            onPlanetSelect={setSelected}
            selectedPlanet={selected}
          />

          <OrbitControls
            enableZoom={false}       /* disable so wheel scrolls the page */
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.22}
            maxPolarAngle={Math.PI / 2.1}
            minPolarAngle={Math.PI / 5}
            dampingFactor={0.14}     /* higher = more responsive, less floaty */
            enableDamping
          />

          <EffectComposer>
            <Bloom
              intensity={1.6}
              luminanceThreshold={0.15}
              luminanceSmoothing={0.85}
              mipmapBlur
            />
          </EffectComposer>
        </Canvas>
      </div>

      {/* ── 2-D overlays (pointer-events: none by default) ── */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <DetailPanel planet={selected} onClose={() => setSelected(null)} />
        <PlanetLegend selected={selected} onSelect={setSelected} />
      </div>
    </section>
  );
}
