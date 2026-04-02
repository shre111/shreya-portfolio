/**
 * Root page — server component shell.
 * All interactive sections are 'use client' components imported below.
 */
import CursorEffect from '@/components/CursorEffect';
import Navbar       from '@/components/Navbar';
import Hero         from '@/components/Hero';
import About        from '@/components/About';
import Skills       from '@/components/Skills';
import Projects     from '@/components/Projects';
import Contact      from '@/components/Contact';

export default function Home() {
  return (
    <>
      {/* Two-layer custom cursor — hides the OS cursor */}
      <CursorEffect />

      {/* Sticky glass navigation bar */}
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
