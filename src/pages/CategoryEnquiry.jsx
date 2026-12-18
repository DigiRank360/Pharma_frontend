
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
  const busy=true
  return <dialog className="cc-dialog" ref={dialog} aria-labelledby="enquiry-title">
    <button type="button" aria-label="Close enquiry" onClick={() => dialog.current.close()}><FiX /></button>
    <h2 id="enquiry-title">{category} enquiry</h2>
    <p>For business quotations and product information. Please exclude prescriptions and patient information.</p>
    <form onSubmit={e=>e.preventDefault()}>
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
      <p>Online trade enquiries are unavailable. No details will be submitted.</p>
      <button className="service-cta" disabled={busy}>Submission unavailable</button>

    </form>
  </dialog>
}
