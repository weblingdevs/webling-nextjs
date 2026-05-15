import styles from './Hero.module.css'
import { profile } from '@/app/data'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.grid} />
      <div className={styles.orb1} />
      <div className={styles.orb2} />

      <div className={styles.inner}>
        <div className={`${styles.badge} anim-fade-up d1`}>
          <span className={`${styles.dot} anim-glow`} />
          Available for new opportunities
        </div>

        <h1 className={`${styles.name} anim-fade-up d2`}>
          <span className={styles.nameFirst}>Okonkwo</span>
          <span className={styles.nameLast}>
            Chijioke<span className={styles.nameDot}>.</span>
          </span>
        </h1>

        <div className={`${styles.meta} anim-fade-up d3`}>
          <span className={styles.roleText}>{profile.title}</span>
          <span className={styles.locBadge}>PORT HARCOURT, NG</span>
        </div>

        <p className={`${styles.summary} anim-fade-up d4`}>
          Self-motivated IT professional with several years of experience delivering
          reliable infrastructure, Microsoft 365 deployments, and end-user support
          across diverse industries. Passionate about AI, IoT, and building smarter
          systems.
        </p>

        <div className={`${styles.ctas} anim-fade-up d5`}>
          <a href="#experience" className="btn-primary">
            View Experience
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 7h12M7 1l6 6-6 6" />
            </svg>
          </a>
          <a href="#contact" className="btn-outline">Get in Touch</a>
        </div>

        <div className={`${styles.stats} anim-fade-up d6`}>
          {[
            { val: '5', sup: '+', label: 'Years Experience' },
            { val: 'M365', sup: '', label: 'Expert Focus' },
            { val: '10', sup: '%', label: 'Satisfaction Uplift' },
            { val: '4', sup: '+', label: 'Volunteer Roles' },
          ].map(s => (
            <div key={s.label} className={styles.stat}>
              <div className={styles.statVal}>
                {s.val}<span className={styles.statAccent}>{s.sup}</span>
              </div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <span className={styles.scrollText}>Scroll</span>
        <div className={`${styles.scrollLine} anim-float`} />
      </div>
    </section>
  )
}
