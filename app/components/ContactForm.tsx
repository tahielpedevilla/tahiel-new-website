'use client'

import { useState, type FormEvent } from 'react'

type SubmissionState = 'idle' | 'sending' | 'sent' | 'error'

export default function ContactForm() {
  const [status, setStatus] = useState<SubmissionState>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')

    const form = event.currentTarget
    const formData = new FormData(form)
    const payload = Object.fromEntries(formData.entries())

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        setStatus('error')
        return
      }

      form.reset()
      setStatus('sent')
    } catch (error) {
      console.error('Contact form request failed', error)
      setStatus('error')
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form-fields">
        <label>
          <span>Name</span>
          <input autoComplete="name" maxLength={100} name="name" required />
        </label>
        <label>
          <span>Email</span>
          <input autoComplete="email" maxLength={254} name="email" required type="email" />
        </label>
        <label className="contact-message-field">
          <span>What do you need help with?</span>
          <textarea maxLength={5000} minLength={10} name="message" required rows={4} />
        </label>
        <label aria-hidden="true" className="contact-form-trap">
          <span>Leave this field empty</span>
          <input autoComplete="off" name="website" tabIndex={-1} />
        </label>
      </div>
      <div className="contact-form-footer">
        <button className="button button-primary" disabled={status === 'sending'} type="submit">
          {status === 'sending' ? 'Sending...' : 'Send message'}
        </button>
      </div>
      {(status === 'sent' || status === 'error') && (
        <p aria-live="polite" className={`contact-form-status${status === 'error' ? ' is-error' : ''}`}>
          {status === 'sent' && 'Thanks — your message is on its way.'}
          {status === 'error' && 'Could not send your message. Please try again or email me directly.'}
        </p>
      )}
    </form>
  )
}
