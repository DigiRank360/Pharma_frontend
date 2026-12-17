import { useState } from 'react'
import { FiX } from 'react-icons/fi'
import data from '../data/trade.json'

const fields = [
  ['fullName', 'Full name'], ['company', 'Company name'], ['email', 'Business email', 'email'],
  ['phone', 'Phone / WhatsApp number', 'tel'], ['country', 'Country'], ['city', 'State / city'],
  ['business', 'Business type', data.clients.items.map(([label]) => label).concat('Other')],
  ['trade', 'Trade type', ['Import', 'Export', 'Distribution']],
  ['product', 'Product name'], ['quantity', 'Required quantity'], ['destination', 'Destination country'],
]

export default function CategoryEnquiry({ dialog, category }) {
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const body = new FormData(form)
    setBusy(true)
    setMessage('')
    try {
      const base = import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? 'http://localhost:3000/api' : '/api')
      const response = await fetch(base + '/trade-enquiries', { method: 'POST', body, signal: AbortSignal.timeout(20000) })
      const result = await response.json()
      if (!response.ok || !result.success || !result.id) {
        setMessage(result.message || 'Please review your enquiry and try again.')
        return
      }
      form.reset()
      setMessage('Enquiry received. Your reference is ' + result.id + '.')
    } catch {
      setMessage('We could not confirm submission. Please check your connection and try again.')
    } finally {
      setBusy(false)
    }
  }
  return <dialog className="cc-dialog" ref={dialog} aria-labelledby="enquiry-title">
    <button type="button" aria-label="Close enquiry" onClick={() => dialog.current.close()}><FiX /></button>
    <h2 id="enquiry-title">{category} enquiry</h2>
    <p>For business quotations and product information. Please exclude prescriptions and patient information.</p>
    <form onSubmit={submit} onChange={() => setMessage('')}>
      <input type="hidden" name="category" value={category} />
      <fieldset disabled={busy}>
        {fields.map(([name, label, type]) => <label key={name}>{label}
          {Array.isArray(type)
            ? <select name={name} defaultValue="" required><option disabled value="">Select an option</option>
              {type.map(value => <option key={value}>{value}</option>)}</select>
            : <input name={name} type={type || 'text'} maxLength={150} required
              placeholder={name === 'quantity' ? 'e.g. 500 boxes' : undefined} />}
        </label>)}
        <label>Additional requirements (optional)<textarea rows="2" name="notes" maxLength={2000} /></label>
      </fieldset>
      <p>Our team will store your business details to review this enquiry.</p>
      <button className="service-cta" disabled={busy}>{busy ? 'Submitting…' : 'Submit enquiry'}</button>
      <div role="status">{message}</div>
    </form>
  </dialog>
}
