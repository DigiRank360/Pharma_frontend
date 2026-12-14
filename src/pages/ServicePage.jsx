import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '@/components/common/Icon'
import { showInfo, showInvalidField } from '@/utils/toast'

// Apni asli company details yahan daal do
const CONTACT = {
  company: 'Royal African Pharma Limited',
  email: 'info@yourdomain.com',
  phone: '+234 800 000 0000',
  address: 'Your street address, City, State, Nigeria',
}

const contactItems = [
  {
    key: 'company',
    label: 'Company',
    value: CONTACT.company,
    href: null,
    icon: null,
  },
  {
    key: 'email',
    label: 'Email',
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    icon: <><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>,
  },
  {
    key: 'phone',
    label: 'Mobile',
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`,
    icon: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />,
  },
  {
    key: 'address',
    label: 'Address',
    value: CONTACT.address,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`,
    icon: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
  },
]

function ContactIcon({ icon }) {
  if (!icon) return <Icon name="building" size={20} />
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
  )
}

const services = {
  wholesale: {
    eyebrow: 'FOR HEALTHCARE BUSINESSES',
    title: 'Better care starts with better supply.',
    description: 'Explore procurement support for pharmacies, hospitals and healthcare organisations.',
    heading: 'A dependable approach to procurement.',
    intro: 'From everyday essentials to medical equipment, discover how our wholesale service is designed to support your organisation.',
    points: [
      ['01', 'Tell us what you need', 'Share the types of products and quantities your organisation is looking for.'],
      ['02', 'Discuss your requirements', 'Product availability, specifications and pricing can be confirmed as part of an enquiry.'],
      ['03', 'Plan your procurement', 'Review the next steps with the team before making a purchasing decision.'],
    ],
    formTitle: 'Preview a wholesale enquiry',
    formLabel: 'Type of requirement',
    options: ['Medicines and pharmacy essentials', 'Medical or dental equipment', 'Personal care and hygiene', 'Other wholesale requirement'],
  },
  regulatory: {
    eyebrow: 'REGULATORY CONSULTANCY',
    title: 'Confidence at every step.',
    description: 'Explore support for product registration and regulatory compliance in Nigeria.',
    heading: 'Guidance for your product journey.',
    intro: 'Understand the information you may need when discussing NAFDAC product registration and compliance support.',
    points: [
      ['01', 'Describe your product', 'Identify the product category and the stage of your registration journey.'],
      ['02', 'Review your requirements', 'Discuss relevant documentation and regulatory questions with a qualified advisor.'],
      ['03', 'Understand next steps', 'Clarify the applicable process and requirements before proceeding.'],
    ],
    formTitle: 'Preview a consultancy enquiry',
    formLabel: 'Area of interest',
    options: ['Product registration', 'Regulatory documentation', 'Compliance assistance', 'Other regulatory question'],
  },
}

function ServicePage({ kind }) {
  const [previewed, setPreviewed] = useState(false)
  const service = services[kind]

  function handlePreview(event) {
    event.preventDefault()
    setPreviewed(true)
    showInfo(kind === 'wholesale'
      ? 'Wholesale enquiry previewed. Online submission is unavailable.'
      : 'Regulatory enquiry previewed. Online submission is unavailable.')
  }

  return <main className="service-page">
    <section className="service-hero"><div className="container">
      <div className="breadcrumbs service-breadcrumbs"><Link to="/">Home</Link><span>/</span><strong>{kind === 'wholesale' ? 'Wholesale & B2B' : 'Regulatory consultancy'}</strong></div>
      <div className="service-hero-layout"><div><div className="eyebrow light-eyebrow"><span /> {service.eyebrow}</div><h1>{service.title}</h1><p>{service.description}</p><a className="button button-lime" href="#enquiry">Explore enquiry preview <Icon name="arrow" size={17} /></a></div><div className="service-hero-emblem" aria-hidden="true"><Icon name={kind === 'wholesale' ? 'building' : 'shield'} size={95} /><span>CARE THAT GOES FURTHER</span></div></div>
    </div></section>
    <section className="container service-content"><div className="service-intro"><div><div className="eyebrow"><span /> WORKING TOGETHER</div><h2>{service.heading}</h2><p>{service.intro}</p></div><div className="service-intro-note"><Icon name="shield" size={25} /><span><strong>Thoughtful support, clearly explained.</strong> Services and online enquiries are shown as a frontend preview.</span></div></div>
      <div className="service-steps">{service.points.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      <div className="service-enquiry" id="enquiry">
        <div className="service-enquiry-copy">
          <div className="eyebrow"><span /> LET'S GET STARTED</div>
          <h2>{service.formTitle}.</h2>

          <aside className="contact-card" aria-label="Contact details">
            <h3>Prefer to talk directly?</h3>
            <ul className="contact-list">
              {contactItems.map((item) => {
                const content = (
                  <>
                    <span className="contact-icon"><ContactIcon icon={item.icon} /></span>
                    <span className="contact-text"><small>{item.label}</small><strong>{item.value}</strong></span>
                  </>
                )
                return (
                  <li key={item.key}>
                    {item.href
                      ? <a className="contact-item" href={item.href} target={item.key === 'address' ? '_blank' : undefined} rel={item.key === 'address' ? 'noopener noreferrer' : undefined}>{content}</a>
                      : <div className="contact-item">{content}</div>}
                  </li>
                )
              })}
            </ul>
          </aside>

          
          <div className="service-notice"><Icon name="lock" size={19} /><span>This is a preview. Your details are not sent or stored. Please do not enter medical information.</span></div>
        </div>
        <div className="service-enquiry-right">
          
        <form className="service-form" onSubmit={handlePreview} onInvalid={showInvalidField} onChange={() => setPreviewed(false)}>
          <div className="form-row">
            <label>Full name
              <input type="text" name="name" autoComplete="name" placeholder="Your full name" required />
            </label>
            <label>Business name
              <input type="text" name="business" autoComplete="organization" placeholder="Your organisation" required />
            </label>
          </div>
          <div className="form-row">
            <label>Mobile number
              <input type="tel" name="mobile" inputMode="tel" autoComplete="tel" placeholder="e.g. 0803 000 0000" pattern="[0-9+ ]{10,16}" title="Enter a valid mobile number (10 to 16 digits)" required />
            </label>
            <label>Email address
              <input type="email" name="email" autoComplete="email" placeholder="name@company.com" required />
            </label>
          </div>
          <label>{service.formLabel}
            <select name="interest" defaultValue="" required>
              <option value="" disabled>Select an option</option>
              {service.options.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>
          <label>Description <span>(optional)</span>
            <textarea name="details" rows="4" placeholder="Tell us a little about your requirement" />
          </label>
          <button className="button button-lime" type="submit">Preview enquiry <Icon name="arrow" size={17} /></button>
          {previewed && <p className="form-message" role="status">This is a frontend preview. Your enquiry has not been sent; online submissions are not connected.</p>}
        </form>
        </div>
      </div>
    </section>
  </main>
}

export default ServicePage