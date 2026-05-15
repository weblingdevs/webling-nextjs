import styles from './Education.module.css'
import { education } from '@/app/data'

export default function Education() {
  return (
    <section id="education" className={styles.section}>
      <div className={styles.container}>
        <span className="section-tag">Academic Background</span>
        <h2 className={styles.heading}>
          <em>Education</em> & Training
        </h2>
        <div className={styles.cards}>
          {education.map((e, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.degree}>{e.degree}</div>
              <div className={styles.institution}>{e.institution}</div>
              <div className={styles.meta}>
                <span className={styles.metaItem}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  {e.period}
                </span>
                <span className={styles.metaItem}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  {e.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
