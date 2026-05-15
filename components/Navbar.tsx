'use client'
import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Volunteer', href: '#volunteer' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ''}`}>
      <a href="#" className={styles.logo}>
        OCP<span className={styles.logoDot}>.</span>
      </a>

      <div className={styles.links}>
        {links.map(l => (
          <a key={l.href} href={l.href} className={styles.link}>{l.label}</a>
        ))}
        <a href="mailto:weblingdevs@gmail.com" className={styles.cta}>Hire Me</a>
      </div>

      <button
        className={styles.hamburger}
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span className={styles.bar} style={{ transform: open ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
        <span className={styles.bar} style={{ transform: open ? 'scaleX(0)' : 'none', opacity: open ? 0 : 1 }} />
        <span className={styles.bar} style={{ transform: open ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
      </button>

      {open && (
        <div className={styles.mobileMenu}>
          {links.map(l => (
            <a key={l.href} href={l.href} className={styles.mobileLink} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="mailto:weblingdevs@gmail.com" className="btn-primary" style={{ width: 'fit-content', marginTop: '0.5rem' }}>
            Hire Me
          </a>
        </div>
      )}
    </nav>
  )
}
