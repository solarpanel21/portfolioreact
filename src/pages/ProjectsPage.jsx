import { motion } from 'framer-motion'
import { projects } from '../data/portfolioData'
import styles from './ProjectsPage.module.css'

function ProjectsPage() {
  return (
    <section>
      <h1>Projects</h1>
      <div className={styles.grid}>
        {projects.map((project, index) => (
          <motion.article
            key={project.title}
            className={styles.card}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: index * 0.08 }}
          >
            <img src={project.image} alt={`${project.title} preview`} className={styles.preview} />
            <div className={styles.content}>
              <h2>{project.title}</h2>
              <p>{project.summary}</p>
              <p>
                <strong>Stack:</strong> {project.stack.join(', ')}
              </p>
              <div className={styles.links}>
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default ProjectsPage
