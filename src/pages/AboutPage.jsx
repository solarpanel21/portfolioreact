import { profile, skills } from '../data/portfolioData'
import styles from './AboutPage.module.css'

function AboutPage() {
  return (
    <section className={styles.about}>
      <div>
        <h1>About</h1>
        <p>{profile.bio}</p>
        <h2>Interests</h2>
        <ul>
          {profile.interests.map((interest) => (
            <li key={interest}>{interest}</li>
          ))}
        </ul>
      </div>
      <aside className={styles.skills}>
        <h2>Skills</h2>
        <ul>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </aside>
    </section>
  )
}

export default AboutPage
