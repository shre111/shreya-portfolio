'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { motion, AnimatePresence } from 'framer-motion';
import SolarSystem, { PlanetData, PLANETS } from './SolarSystem';

/* ─── Animated skill bar (pulse glow) ─── */
function SkillBar({ skill, color }: { skill: number; color: string }) {
  return (
    <div style={{ marginTop: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
        <span style={{ fontSize: '0.78rem', color: '#cbd5f5', fontWeight: 600 }}>Proficiency</span>
        <span style={{ fontSize: '0.78rem', color, fontWeight: 700 }}>{skill}%</span>
      </div>

      <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.08)' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill}%` }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            height: '100%',
            borderRadius: 999,
            background: `linear-gradient(90deg, ${color}aa, ${color})`,
          }}
        >
          {/* Glow layer */}
          <motion.div
            animate={{
              opacity: [0.4, 0.9, 0.4],
              boxShadow: [
                `0 0 6px ${color}55`,
                `0 0 16px ${color}aa`,
                `0 0 6px ${color}55`,
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              height: '100%',
              borderRadius: 999,
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}

/* ─── Planet detail panel ─── */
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
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            top: '50%',
            right: 'clamp(1rem,4vw,2.5rem)',
            transform: 'translateY(-50%)',
            width: 'min(300px, 85vw)',
            background: 'rgba(10,8,25,0.75)',
            backdropFilter: 'blur(20px)',
            border: `1px solid ${planet.color}22`,
            borderRadius: 16,
            padding: '1.5rem',
            zIndex: 20,
            pointerEvents: 'auto',
          }}
        >
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: 12, right: 12,
              background: 'rgba(255,255,255,0.06)', border: 'none',
              borderRadius: '50%', width: 28, height: 28,
              color: '#94a3b8', cursor: 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            ✕
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: '1rem' }}>
            <motion.div
              animate={{
                boxShadow: [
                  `0 0 6px ${planet.glowColor}`,
                  `0 0 14px ${planet.glowColor}`,
                  `0 0 6px ${planet.glowColor}`,
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                width: 14,
                height: 14,
                borderRadius: '50%',
                background: planet.color,
              }}
            />
            <div>
              <div style={{ fontWeight: 800, fontSize: '1.15rem', color: '#f8fafc' }}>
                {planet.name}
              </div>
              <div style={{ fontSize: '0.75rem', color: planet.color }}>
                {planet.category}
              </div>
            </div>
          </div>

          <SkillBar skill={planet.skill} color={planet.color} />

          <p style={{
            fontSize: '0.875rem',
            color: '#cbd5f5',
            marginTop: '1rem',
          }}>
            {planet.description}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Planet legend ─── */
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
      style={{
        position: 'absolute',
        bottom: '1.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '0.5rem',
        padding: '0.6rem 1rem',
        background: 'rgba(10,8,25,0.65)',
        borderRadius: 999,
      }}
    >
      {PLANETS.map((p) => (
        <motion.button
          key={p.name}
          onClick={() => onSelect(p)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '4px 12px',
            borderRadius: 999,
            background: 'rgba(255,255,255,0.06)',
          }}
        >
          <motion.span
            animate={{
              boxShadow: [
                `0 0 4px ${p.glowColor}`,
                `0 0 10px ${p.glowColor}`,
                `0 0 4px ${p.glowColor}`,
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: p.color,
            }}
          />
          <span style={{ color: '#e2e8f0' }}>{p.name}</span>
        </motion.button>
      ))}
    </motion.div>
  );
}

/* ─── Main section ─── */
export default function SkillsV2() {
  const [selected, setSelected] = useState<PlanetData | null>(null);

  return (
    <section style={{ height: '100vh', background: '#05030d' }}>
      <Canvas>
        <SolarSystem
          onPlanetSelect={setSelected}
          selectedPlanet={selected}
        />
        <OrbitControls />
        <EffectComposer>
          <Bloom intensity={1.6} />
        </EffectComposer>
      </Canvas>

      <DetailPanel planet={selected} onClose={() => setSelected(null)} />
      <PlanetLegend selected={selected} onSelect={setSelected} />
    </section>
  );
}