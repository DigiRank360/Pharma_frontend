import { useState } from 'react'
import { forms, states, validate } from '@/data/joinUsFields'
import { categories } from '@/data/joinUs.json'

function Field({ field, value, update, error }) {
  const { name, label, required, type, options, limit } = field
  const id = 'join-' + name
  const props = {
    id, name, required, value: value ?? '', onChange: e => update(e.target.value),
    'aria-invalid': Boolean(error), 'aria-describedby': error ? id + '-error' : undefined,
  }
  const caption = <>{label}{required && <span aria-hidden="true"> *</span>}</>
  const warning = error && <small id={id + '-error'}>{error}</small>
  if (type === 'checkbox' || type === 'radio') {
    const multi = type === 'checkbox'
    const selected = value || []
    return <fieldset className="ju-wide">
      <legend>{caption}</legend>
      <div className="ju-options">
        {(options || categories.map(([title]) => title)).map(option =>
          <label key={option}>
            <input name={name} type={type} value={option} aria-invalid={Boolean(error)} aria-describedby={props['aria-describedby']}
              checked={multi ? selected.includes(option) : value === option}
              onChange={e => update(!multi ? option : e.target.checked ? [...selected, option] : selected.filter(item => item !== option))} />
            {option}
          </label>)}
      </div>{warning}
    </fieldset>
  }
  if (type === 'consent') return <div className="ju-wide">
    <label className="ju-consent"><input {...props} type="checkbox" checked={Boolean(value)} onChange={e => update(e.target.checked)} /><span>{caption}</span></label>
    {warning}
  </div>
  return <div className={type === 'textarea' ? 'ju-wide' : undefined}>
    <label htmlFor={id}>{caption}</label>
    {type === 'select' ? <select {...props}><option value="">Select an option</option>
      {options.map(option => <option key={option}>{option}</option>)}</select>
      : type === 'textarea' ? <textarea {...props} rows={4} maxLength={limit} />
      : <input {...props} type={type} maxLength={limit} placeholder={type === 'tel' ? '+234 …' : type === 'url' ? 'https://' : undefined} />}
    {warning}
  </div>
}

export default function ApplicationForm({ kind, copy, submitEnquiry }) {
  const [values, setValues] = useState({ country: 'Nigeria' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const fields = forms[kind].map(field => field.name === 'state' && values.country.trim().toLowerCase() === 'nigeria'
    ? { ...field, type: 'select', options: states } : field)
  const busy = status === 'sending'
  function update(name, value) {
    setValues(previous => ({ ...previous, [name]: value, ...(name === 'country' && { state: '' }) }))
    setErrors(previous => ({ ...previous, [name]: '' }))
    setStatus('')
  }
  async function check(event) {
    event.preventDefault()
    if (busy || status === 'sent') return
    const invalid = {}
    for (const field of fields) {
      const error = validate(field, values[field.name])
      if (error) invalid[field.name] = error
    }
    setErrors(invalid)
    const first = Object.keys(invalid)[0]
    if (first) {
      setStatus('invalid')
      event.currentTarget.querySelector('[name="' + first + '"]').focus()
      return
    }
    if (!submitEnquiry) return setStatus('checked')
    setStatus('sending')
    try {
      const confirmed = await submitEnquiry({ ...values, enquiryType: kind })
      setStatus(confirmed === true ? 'sent' : 'failed')
    } catch {
      setStatus('failed')
    }
  }
  return <section className="ju-form" id="enquiry" tabIndex={-1}>
    <h2>{copy.heading}</h2><p>{copy.description}</p>
    {!submitEnquiry && <p className="ju-note">Preview only. Online applications are unavailable. You can check your entries here. Nothing is sent or saved.</p>}
    <p>Fields marked * are required.</p>
    <form noValidate onSubmit={check} data-enquiry-type={kind} autoComplete="off">
      <fieldset disabled={busy || status === 'sent'} className="ju-fields">
        {fields.map(field => <Field key={field.name} field={field} value={values[field.name]}
          error={errors[field.name]} update={value => update(field.name, value)} />)}
      </fieldset>
      <button className="service-cta" disabled={busy || status === 'sent'}>
        {busy ? 'Sending…' : submitEnquiry ? copy.submit : 'Check enquiry details'}
      </button>
      <p role="status">{{
        checked: 'Your entries passed the form checks. No application has been submitted.',
        invalid: 'Please correct the highlighted fields.',
        failed: 'Submission could not be confirmed. Please try again.',
        sent: 'Your enquiry has been received.',
      }[status]}</p>
    </form>
  </section>
}
