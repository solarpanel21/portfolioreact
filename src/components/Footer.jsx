import { socials } from '../data/portfolioData'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copy}>© {new Date().getFullYear()} Asher Drake</p>
      <div className={styles.links}>
        {socials.map((social) => (
          <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
            {social.label}
          </a>
        ))}
      </div>
    </footer>
  )
}

export default Footer
