import { motion } from 'framer-motion'
import { profile } from '../data/portfolioData'
import styles from './HomePage.module.css'

function HomePage() {
  return (
    <section className={styles.home}>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className={styles.hero}
      >
        <img src={profile.avatar} alt={`${profile.name} portrait`} className={styles.avatar} />
        <div>
          <h1>{profile.name}</h1>
          <h2>{profile.role}</h2>
          <p>{profile.bio}</p>
        </div>
      </motion.div>
      <p className={styles.welcome}>
        Welcome to my portfolio. Use the navbar to switch sections and view projects, background, and contact details.
      </p>
    </section>
  )
}

export default HomePage
