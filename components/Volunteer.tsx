import styles from './Volunteer.module.css'
import { volunteer } from '@/app/data'

export default function Volunteer() {
  return (
    <section id="volunteer" className={styles.section}>
      <div className={styles.container}>
        <span className="section-tag" style={{ color: 'var(--accent)' }}>Community</span>
        <h2 className={styles.heading}>
          Volunteer <em>Work</em>
        </h2>
        <div className={styles.grid}>
          {volunteer.map((v, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.org}>{v.org}</div>
              <div className={styles.role}>{v.role}</div>
              <p className={styles.desc}>{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
