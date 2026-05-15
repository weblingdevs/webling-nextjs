'use client'
import { profile } from '@/app/data'

export default function Contact() {
  return (
    <section id="contact" style={{
      background: 'var(--paper)',
      padding: '7rem 2.5rem',
      borderTop: '1px solid var(--border)',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          background: 'var(--ink)',
          borderRadius: '28px',
          padding: 'clamp(3rem, 6vw, 5rem)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* Glow orb */}
          <div style={{
            position: 'absolute',
            top: '-30%', right: '-10%',
            width: '500px', height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0,200,150,0.15) 0%, transparent 70%)',
            pointerEvents: 'none',
          }} />

          <span className="section-tag" style={{ marginBottom: '1.5rem' }}>Let&apos;s Talk</span>

          <h2 style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
            fontWeight: 400,
            letterSpacing: '-0.03em',
            color: 'var(--paper)',
            lineHeight: 1.1,
            marginBottom: '1.5rem',
          }}>
            Ready to Elevate Your<br />
            <em style={{ color: 'var(--accent)' }}>IT Infrastructure?</em>
          </h2>

          <p style={{
            color: 'rgba(245,243,238,0.55)',
            maxWidth: '520px',
            lineHeight: 1.75,
            fontSize: '0.95rem',
            marginBottom: '3rem',
          }}>
            Whether you need Microsoft 365 deployment, system administration, network
            infrastructure, or a dedicated IT specialist — I&apos;m ready to deliver results.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
            {[
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                ),
                label: 'Email',
                value: profile.email,
                href: `mailto:${profile.email}`,
              },
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12 19.79 19.79 0 0 1 1.1 3.44 2 2 0 0 1 3.08 1.25h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16l.92.92z"/>
                  </svg>
                ),
                label: 'Phone',
                value: profile.phone,
                href: `tel:${profile.phone}`,
              },
              {
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect x="2" y="9" width="4" height="12"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                ),
                label: 'LinkedIn',
                value: profile.linkedin,
                href: profile.linkedinUrl,
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === 'LinkedIn' ? '_blank' : undefined}
                rel={item.label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  textDecoration: 'none',
                  padding: '1rem 1.4rem',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  transition: 'all 0.25s ease',
                  maxWidth: '480px',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.background = 'rgba(0,200,150,0.12)'
                  el.style.borderColor = 'rgba(0,200,150,0.3)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.background = 'rgba(255,255,255,0.05)'
                  el.style.borderColor = 'rgba(255,255,255,0.08)'
                }}
              >
                <span style={{
                  width: '40px', height: '40px',
                  borderRadius: '10px',
                  background: 'rgba(0,200,150,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--accent)',
                  flexShrink: 0,
                }}>
                  {item.icon}
                </span>
                <div>
                  <div style={{
                    fontFamily: "'Fira Code', monospace",
                    fontSize: '0.65rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'rgba(245,243,238,0.4)',
                    marginBottom: '0.2rem',
                  }}>
                    {item.label}
                  </div>
                  <div style={{ color: 'var(--paper)', fontSize: '0.9rem' }}>
                    {item.value}
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.08)',
            paddingTop: '2rem',
            fontFamily: "'Fira Code', monospace",
            fontSize: '0.72rem',
            color: 'rgba(245,243,238,0.3)',
            letterSpacing: '0.08em',
          }}>
            © 2026 Okonkwo Chijioke Peter — All rights reserved.
          </div>
        </div>
      </div>
    </section>
  )
}
