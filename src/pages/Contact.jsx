import { useState } from 'react'
import { api, useAction } from '../api/client'
function Form({ subscribe = false }) {
  const [busy, run] = useAction()
  const [sent, set] = useState(false)
  function send(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    run(async () => {
      await api.post(subscribe ? '/newsletter/subscribe' : '/contact', data)
      set(true)
    })
  }
  return (
    <section className="checkout-panel">
      <h2>{subscribe ? 'Newsletter' : 'Contact us'}</h2>
      {sent ? (
        <p role="status">{subscribe ? 'Subscription confirmed.' : 'Thank you. Your message was received.'}</p>
      ) : (
        <form className="auth-form" onSubmit={send}>
          {!subscribe && (
            <label>
              Name
              <input name="name" required maxLength="120" />
            </label>
          )}
          <label>
            Email
            <input type="email" name="email" required maxLength="254" />
          </label>
          {!subscribe && (
            <label>
              Message · Please exclude medical information
              <textarea name="message" required maxLength="2000" rows="5" />
            </label>
          )}
          <button className="button button-lime" disabled={busy}>
            {subscribe ? 'Subscribe' : 'Send message'}
          </button>
        </form>
      )}
    </section>
  )
}
export default function Contact() {
  return (
    <main className="container section rap">
      <h1>Get in touch</h1>
      <div className="checkout-layout">
        <Form />
        <Form subscribe />
      </div>
    </main>
  )
}
