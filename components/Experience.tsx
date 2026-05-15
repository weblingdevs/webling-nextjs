import styles from './Experience.module.css'
import { experience } from '@/app/data'

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.tag}>Career Journey</span>
          <h2 className={styles.heading}>
            Work <em>Experience</em>
          </h2>
          <p className={styles.sub}>A track record of delivering reliable IT solutions across diverse industries in Nigeria.</p>
        </div>

        <div className={styles.timeline}>
          {experience.map((exp, i) => (
            <div key={i} className={styles.item}>
              <div className={styles.left}>
                <span className={styles.period}>{exp.period}</span>
                <span className={styles.location}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  {exp.location}
                </span>
              </div>

              <div className={styles.connector}>
                <div className={styles.dot} />
                <div className={styles.line} />
              </div>

              <div className={styles.card}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.role}>{exp.role}</h3>
                  <span className={styles.company}>{exp.company}</span>
                </div>
                <ul className={styles.list}>
                  {exp.highlights.map((h, j) => (
                    <li key={j} className={styles.listItem}>
                      <span className={styles.bullet} />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
