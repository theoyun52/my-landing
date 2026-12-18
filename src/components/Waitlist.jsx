import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'howmuch-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    const emails = stored ? JSON.parse(stored) : []

    if (!Array.isArray(emails)) {
      return []
    }

    return [
      ...new Set(
        emails
          .filter((email) => typeof email === 'string')
          .map((email) => email.trim().toLowerCase())
          .filter((email) => EMAIL_PATTERN.test(email)),
      ),
    ]
  } catch {
    return []
  }
}

function Waitlist() {
  const [emails, setEmails] = useState(readWaitlist)
  const [email, setEmail] = useState('')
  const [feedback, setFeedback] = useState(null)

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setFeedback({ type: 'error', message: content.waitlist.error })
      return
    }

    if (emails.includes(normalizedEmail)) {
      setFeedback({ type: 'error', message: content.waitlist.duplicate })
      return
    }

    const updatedEmails = [...emails, normalizedEmail]

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEmails))
      setEmails(updatedEmails)
      setEmail('')
      setFeedback({ type: 'success', message: content.waitlist.done })
    } catch {
      setFeedback({ type: 'error', message: content.waitlist.storageError })
    }
  }

  return (
    <section className="content-section waitlist-section" id={content.waitlist.id}>
      <div className="section-shell solution-layout">
        <div className="section-heading">
          <p className="eyebrow">{content.waitlist.eyebrow}</p>
          <h2>{content.waitlist.title}</h2>
          <p>{content.waitlist.description}</p>
        </div>
        <div className="waitlist-panel">
          <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
            <div className="waitlist-field">
              <label htmlFor="waitlist-email">{content.waitlist.emailLabel}</label>
              <input
                autoComplete="email"
                id="waitlist-email"
                name="email"
                onChange={(event) => setEmail(event.target.value)}
                placeholder={content.waitlist.placeholder}
                type="email"
                value={email}
              />
            </div>
            <button className="button button-primary" type="submit">
              {content.waitlist.button}
            </button>
          </form>
          {feedback && (
            <p className="waitlist-message" data-status={feedback.type} role="status">
              {feedback.message}
            </p>
          )}
          <p className="waitlist-count">
            {content.waitlist.count.replace('{count}', String(emails.length))}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Waitlist
