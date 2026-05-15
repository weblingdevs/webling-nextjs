import styles from './Skills.module.css'
import { skills, courses, enthusiast } from '@/app/data'

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>Capabilities</span>
          <h2 className={styles.heading}>Skills &amp; <em>Expertise</em></h2>
        </div>

        <div className={styles.grid}>
          {/* Skills bars */}
          <div className={styles.skillsPanel}>
            <h3 className={styles.panelTitle}>Technical Skills</h3>
            <div className={styles.bars}>
              {skills.map((s) => (
                <div key={s.name} className={styles.barItem}>
                  <div className={styles.barMeta}>
                    <span className={styles.barName}>{s.name}</span>
                    <span className={styles.barPct}>{s.level}%</span>
                  </div>
                  <div className={styles.barTrack}>
                    <div className={styles.barFill} style={{ width: `${s.level}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div className={styles.interestsPanel}>
            <h3 className={styles.panelTitle}>Enthusiast Areas</h3>
            <div className={styles.interests}>
              {enthusiast.map((e) => (
                <div key={e.title} className={styles.interestCard}>
                  <div className={styles.interestIcon}>
                    {e.title.includes('Emerg') ? '🔭' : '⚙️'}
                  </div>
                  <h4 className={styles.interestTitle}>{e.title}</h4>
                  <p className={styles.interestDesc}>{e.description}</p>
                </div>
              ))}
            </div>

            <h3 className={styles.panelTitle} style={{ marginTop: '2.5rem' }}>Certifications</h3>
            <div className={styles.courses}>
              {courses.map((c) => (
                <div key={c.title} className={styles.courseCard}>
                  <div className={styles.courseProvider}>{c.provider}</div>
                  <h4 className={styles.courseTitle}>{c.title}</h4>
                  <p className={styles.courseDesc}>{c.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
