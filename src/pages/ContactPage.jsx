import { useMemo, useState } from 'react'
import { contactEmail, socials } from '../data/portfolioData'
import styles from './ContactPage.module.css'

const defaultForm = {
  name: '',
  email: '',
  message: '',
}

function validate(formData) {
  const errors = {}

  if (!formData.name.trim()) {
    errors.name = 'Name is required.'
  }
  if (!formData.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!formData.message.trim()) {
    errors.message = 'Message is required.'
  } else if (formData.message.trim().length < 15) {
    errors.message = 'Message should be at least 15 characters.'
  }

  return errors
}

function ContactPage() {
  const [formData, setFormData] = useState(defaultForm)
  const [submitted, setSubmitted] = useState(false)
  const [attempted, setAttempted] = useState(false)
  const errors = useMemo(() => validate(formData), [formData])

  const onChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setSubmitted(false)
  }

  const onSubmit = (event) => {
    event.preventDefault()
    setAttempted(true)
    const hasErrors = Object.keys(validate(formData)).length > 0
    if (hasErrors) {
      setSubmitted(false)
      return
    }
    setSubmitted(true)
    setAttempted(false)
    setFormData(defaultForm)
  }

  return (
    <section>
      <h1>Contact</h1>
      <div className={styles.layout}>
        <aside className={styles.info}>
          <h2>Reach me directly</h2>
          <p>
            <strong>Email:</strong> <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </p>
          <ul>
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={formData.name} onChange={onChange} />
          {attempted && errors.name && <span className={styles.error}>{errors.name}</span>}

          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={formData.email} onChange={onChange} />
          {attempted && errors.email && <span className={styles.error}>{errors.email}</span>}

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={onChange}
          />
          {attempted && errors.message && <span className={styles.error}>{errors.message}</span>}

          <button type="submit">Send Message</button>
          {submitted && (
            <p className={styles.success}>Thanks! Your message passed validation and is ready to send.</p>
          )}
        </form>
      </div>
    </section>
  )
}

export default ContactPage
