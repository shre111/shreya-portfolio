'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

const NAV_LINKS = [
  { label: 'About',    href: '#about'    },
  { label: 'Skills',   href: '#skills'   },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact'  },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [menuOpen,    setMenuOpen]    = useState(false);
  const [activeLink,  setActiveLink]  = useState('');

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40));

  // Close menu on resize to desktop
  useEffect(() => {
    const handler = () => { if (window.innerWidth >= 768) setMenuOpen(false); };
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const handleNavClick = (href: string) => {
    setActiveLink(href);
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* ─── Main bar ─── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0,   opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 clamp(1rem, 4vw, 2.5rem)',
          height: 64,
          transition: 'background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease',
          background: scrolled
            ? 'rgba(3,2,10,0.7)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(124,58,237,0.15)'
            : '1px solid transparent',
          boxShadow: scrolled
            ? '0 4px 32px rgba(0,0,0,0.4)'
            : 'none',
        }}
      >
        {/* Logo */}
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          style={{
            cursor: 'none',
            background: 'none',
            border: 'none',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          {/* Animated logo mark */}
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{
              width: 28,
              height: 28,
              borderRadius: '6px',
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 13,
              fontWeight: 700,
              color: '#fff',
            }}
          >
            S
          </motion.div>
          <span
            style={{
              fontWeight: 700,
              fontSize: '1rem',
              letterSpacing: '-0.02em',
              color: 'var(--text)',
            }}
          >
            shreya<span className="gradient-text">.dev</span>
          </span>
        </motion.button>

        {/* Desktop links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}
             className="hidden md:flex">
          {NAV_LINKS.map((link) => (
            <motion.button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              whileHover={{ y: -1 }}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'none',
                fontSize: '0.875rem',
                fontWeight: 500,
                color: activeLink === link.href ? '#7c3aed' : 'var(--text-muted)',
                position: 'relative',
                letterSpacing: '0.01em',
                transition: 'color 0.2s',
              }}
            >
              {link.label}
              {activeLink === link.href && (
                <motion.span
                  layoutId="nav-indicator"
                  style={{
                    position: 'absolute',
                    bottom: -4,
                    left: 0,
                    right: 0,
                    height: 2,
                    borderRadius: 999,
                    background: 'linear-gradient(90deg, #7c3aed, #06b6d4)',
                  }}
                />
              )}
            </motion.button>
          ))}

          <a
            href="https://github.com/shre111"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '0.875rem',
              fontWeight: 500,
              color: 'var(--text-muted)',
              textDecoration: 'none',
              cursor: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#7c3aed')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            GitHub ↗
          </a>
          <ThemeToggle />
        </nav>

        {/* Mobile: theme toggle + hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}
             className="flex md:hidden">
          <ThemeToggle />
          <motion.button
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle menu"
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--glass-border)',
              borderRadius: 8,
              padding: '6px 8px',
              cursor: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              backdropFilter: 'blur(8px)',
            }}
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={
                  menuOpen
                    ? i === 0
                      ? { rotate: 45,  y: 8  }
                      : i === 1
                      ? { opacity: 0   }
                      : { rotate: -45, y: -8 }
                    : { rotate: 0, y: 0, opacity: 1 }
                }
                transition={{ duration: 0.22 }}
                style={{
                  display: 'block',
                  width: 20,
                  height: 2,
                  borderRadius: 2,
                  background: 'var(--text)',
                  transformOrigin: 'center',
                }}
              />
            ))}
          </motion.button>
        </div>
      </motion.header>

      {/* ─── Mobile drawer ─── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y:   0  }}
            exit={{    opacity: 0, y: -16  }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              top: 64,
              left: 0,
              right: 0,
              zIndex: 999,
              background: 'rgba(3,2,10,0.92)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(124,58,237,0.15)',
              padding: '1.5rem clamp(1rem,4vw,2.5rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
            }}
          >
            {NAV_LINKS.map((link, idx) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x:   0  }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => handleNavClick(link.href)}
                style={{
                  background: 'none',
                  border: 'none',
                  textAlign: 'left',
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  color: 'var(--text)',
                  cursor: 'none',
                  letterSpacing: '-0.01em',
                }}
              >
                {link.label}
              </motion.button>
            ))}
            <a
              href="https://github.com/shre111"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 500, cursor: 'none' }}
            >
              GitHub ↗
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
