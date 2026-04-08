import type { Metadata } from 'next';
import CursorEffect from '@/components/CursorEffect';
import HeroV2       from '@/components/v2/HeroV2';
import SkillsV2     from '@/components/v2/SkillsV2';

export const metadata: Metadata = {
  title: 'Shreya Dantani — 3D Portfolio',
  description: 'Interactive 3D particle-galaxy portfolio of Shreya Dantani, AI Full Stack Engineer.',
};

export default function PortfolioV2() {
  return (
    <main style={{ background: '#03020a' }}>
      {/* Custom cursor — renders over every canvas */}
      <CursorEffect />

      {/* 1. Hero — particle galaxy name */}
      <HeroV2 />

      {/* 2. Skills — solar system orrery */}
      <SkillsV2 />
    </main>
  );
}
