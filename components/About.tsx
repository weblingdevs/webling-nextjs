import { profile } from '@/app/data'

const tags = [
  'Microsoft 365', 'Active Directory', 'Technical Support', 'Network Config',
  'System Admin', 'Security & Compliance', 'Troubleshooting', 'Cloud Resources',
  'Broadcast Tech', 'AI Enthusiast', 'IoT Explorer', 'End-User Training',
]

export default function About() {
  const repeated = [...tags, ...tags]
  return (
    <section id="about" style={{ background: 'var(--paper)', overflow: 'hidden' }}>
      {/* Marquee ticker */}
      <div style={{
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '1rem 0',
        overflow: 'hidden',
        background: 'rgba(0,200,150,0.04)',
      }}>
        <div className="marquee-track">
          {repeated.map((t, i) => (
            <span key={i} style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '1.5rem',
              padding: '0 1.5rem',
              fontFamily: "'Fira Code', monospace",
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--muted)',
              whiteSpace: 'nowrap',
            }}>
              <span style={{ color: 'var(--accent)', fontSize: '0.6rem' }}>◆</span>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* About content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '7rem 2.5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '5rem',
          alignItems: 'center',
        }}>
          <div>
            <span className="section-tag">The Story</span>
            <h2 style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 'clamp(2.2rem, 4.5vw, 3.5rem)',
              fontWeight: 400,
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              marginBottom: '1.8rem',
            }}>
              Passionate about <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>technology</em>{' '}
              that works.
            </h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.78, fontSize: '0.95rem', marginBottom: '1.2rem' }}>
              {profile.summary}
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.78, fontSize: '0.95rem' }}>
              Based in Port Harcourt, Nigeria, I thrive at the intersection of infrastructure
              reliability and cutting-edge solutions — from deploying enterprise Microsoft 365
              environments to exploring AI and IoT possibilities.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {[
              {
                icon: '🛡️',
                title: 'Security-First Mindset',
                desc: 'Every deployment I oversee prioritises MFA, compliance, and secure access management from day one.',
              },
              {
                icon: '⚡',
                title: 'Rapid Problem Resolution',
                desc: 'Proven track record of diagnosing and resolving complex infrastructure issues with minimal downtime.',
              },
              {
                icon: '🤝',
                title: 'User-Centred Support',
                desc: 'I believe great IT is invisible. My user training approach boosted client satisfaction by 10% in a single year.',
              },
            ].map((item) => (
              <div key={item.title} className="card-lift" style={{
                background: 'rgba(255,255,255,0.65)',
                border: '1px solid var(--border)',
                borderRadius: '16px',
                padding: '1.4rem 1.6rem',
                display: 'flex',
                gap: '1rem',
                alignItems: 'flex-start',
              }}>
                <span style={{ fontSize: '1.4rem', lineHeight: 1 }}>{item.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem', marginBottom: '0.3rem' }}>{item.title}</div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--muted)', lineHeight: 1.65 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about > div:last-child > div { grid-template-columns: 1fr !important; gap: 3rem !important; padding: 5rem 1.5rem !important; }
        }
      `}</style>
    </section>
  )
}
