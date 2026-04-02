'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { SectionHeading } from './About';

/* ─── Floating label input ─── */
function FloatingInput({
  id,
  label,
  type = 'text',
  multiline = false,
  value,
  onChange,
}: {
  id: string;
  label: string;
  type?: string;
  multiline?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  const raised = focused || value.length > 0;

  const sharedStyle: React.CSSProperties = {
    width: '100%',
    padding: multiline ? '2rem 1rem 0.875rem' : '1.5rem 1rem 0.5rem',
    background: 'var(--bg-card)',
    border: `1px solid ${focused ? '#7c3aed' : 'var(--glass-border)'}`,
    borderRadius: 12,
    color: 'var(--text)',
    fontSize: '0.95rem',
    fontFamily: 'inherit',
    outline: 'none',
    backdropFilter: 'blur(8px)',
    transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
    boxShadow: focused ? '0 0 0 3px rgba(124,58,237,0.15)' : 'none',
    resize: multiline ? 'vertical' : undefined,
    minHeight: multiline ? 140 : undefined,
  };

  return (
    <div style={{ position: 'relative' }}>
      {/* Floating label */}
      <motion.label
        htmlFor={id}
        animate={{
          y:        raised ? -12 : 0,
          scale:    raised ? 0.78 : 1,
          color:    focused ? '#7c3aed' : 'var(--text-muted)',
        }}
        transition={{ duration: 0.2 }}
        style={{
          position: 'absolute',
          left: 14,
          top: multiline ? 20 : '50%',
          transform: multiline ? undefined : 'translateY(-50%)',
          transformOrigin: 'left center',
          fontSize: '0.95rem',
          fontWeight: 500,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        {label}
      </motion.label>

      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={sharedStyle}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={sharedStyle}
        />
      )}
    </div>
  );
}

/* ─── Social link pill ─── */
function SocialLink({ href, icon, label, color }: { href: string; icon: string; label: string; color: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="glass-card"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '0.75rem 1.25rem',
        textDecoration: 'none',
        color: 'var(--text)',
        cursor: 'none',
        flex: 1,
        minWidth: 140,
      }}
    >
      <span style={{ fontSize: 20 }}>{icon}</span>
      <div>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500 }}>{label}</div>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, color }}>{href.replace('https://', '').replace('mailto:', '')}</div>
      </div>
    </motion.a>
  );
}

/* ─── Contact section ─── */
export default function Contact() {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const [name,    setName]    = useState('');
  const [email,   setEmail]   = useState('');
  const [message, setMessage] = useState('');
  const [status,  setStatus]  = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    /* Simulate async submission — replace with real endpoint */
    await new Promise((r) => setTimeout(r, 1400));
    setStatus('sent');
    setName(''); setEmail(''); setMessage('');
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <section
      id="contact"
      className="section-pad"
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Ambient orbs */}
      <div style={{
        position: 'absolute', bottom: '-8%', left: '50%', transform: 'translateX(-50%)',
        width: 600, height: 300, borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(124,58,237,0.1) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div ref={ref} style={{ maxWidth: 1100, margin: '0 auto', padding: '0 clamp(1rem,5vw,2.5rem)' }}>
        <SectionHeading
          label="CONTACT"
          title={<>Let&apos;s <span className="gradient-text">Connect</span></>}
          subtitle="Have a project in mind or just want to say hi? My inbox is always open."
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
          gap: '3rem',
          alignItems: 'start',
        }}>
          {/* ─── Left: info ─── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <div>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text)', marginBottom: '0.75rem', letterSpacing: '-0.02em' }}>
                Get in touch
              </h3>
              <p style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.75 }}>
                I&apos;m open to full-time roles, freelance projects, and research collaborations.
                Whether it&apos;s AI, full-stack, or something in between — let&apos;s talk.
              </p>
            </div>

            {/* Social links */}
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <SocialLink href="mailto:shreya@example.com"    icon="✉️" label="Email"    color="#7c3aed" />
              <SocialLink href="https://github.com/shre111"   icon="🐙" label="GitHub"   color="#94a3b8" />
              <SocialLink href="https://linkedin.com/in/shre111" icon="💼" label="LinkedIn" color="#0ea5e9" />
            </div>

            {/* "Currently available" card */}
            <motion.div
              className="glass-card"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.6 }}
              style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', gap: 12 }}
            >
              <div style={{
                width: 10, height: 10, borderRadius: '50%',
                background: '#10b981', flexShrink: 0,
                boxShadow: '0 0 8px #10b981',
                animation: 'pulse-ring 2s ease-out infinite',
              }} />
              <div>
                <div style={{ fontWeight: 700, color: 'var(--text)', fontSize: '0.95rem' }}>
                  Available for opportunities
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Typically responds within 24 hours
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ─── Right: form ─── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <form onSubmit={handleSubmit} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <FloatingInput id="name"    label="Your Name"    value={name}    onChange={setName}    />
              <FloatingInput id="email"   label="Email Address" type="email" value={email}   onChange={setEmail}   />
              <FloatingInput id="message" label="Message"       multiline     value={message} onChange={setMessage} />

              <motion.button
                type="submit"
                disabled={status === 'sending' || status === 'sent'}
                whileHover={status === 'idle' ? { scale: 1.02, boxShadow: '0 0 28px rgba(124,58,237,0.45)' } : {}}
                whileTap={status === 'idle' ? { scale: 0.98 } : {}}
                style={{
                  padding: '0.9rem',
                  borderRadius: 12,
                  background: status === 'sent'
                    ? 'linear-gradient(135deg, #10b981, #059669)'
                    : 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  border: 'none',
                  cursor: status === 'idle' ? 'none' : 'default',
                  transition: 'background 0.3s ease',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <AnimatePresence mode="wait">
                  {status === 'idle' && (
                    <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      Send Message →
                    </motion.span>
                  )}
                  {status === 'sending' && (
                    <motion.span key="sending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                      <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        style={{ display: 'inline-block', width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%' }} />
                      Sending…
                    </motion.span>
                  )}
                  {status === 'sent' && (
                    <motion.span key="sent" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      ✓ Message Sent!
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        style={{
          marginTop: '5rem',
          paddingTop: '2rem',
          borderTop: '1px solid var(--border)',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.82rem',
          fontWeight: 500,
        }}
      >
        <p>
          Designed & built by{' '}
          <span className="gradient-text" style={{ fontWeight: 700 }}>Shreya Dantani</span>
          {' '}· {new Date().getFullYear()}
        </p>
        <p style={{ marginTop: 4, opacity: 0.6 }}>
          Built with Next.js 16 · Framer Motion 12 · Tailwind CSS v4
        </p>
      </motion.footer>
    </section>
  );
}
