import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '@/components/common/Icon'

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
  }

  return <main className="service-page">
    <section className="service-hero"><div className="container">
      <div className="breadcrumbs service-breadcrumbs"><Link to="/">Home</Link><span>/</span><strong>{kind === 'wholesale' ? 'Wholesale & B2B' : 'Regulatory consultancy'}</strong></div>
      <div className="service-hero-layout"><div><div className="eyebrow light-eyebrow"><span /> {service.eyebrow}</div><h1>{service.title}</h1><p>{service.description}</p><a className="button button-lime" href="#enquiry">Explore enquiry preview <Icon name="arrow" size={17} /></a></div><div className="service-hero-emblem" aria-hidden="true"><Icon name={kind === 'wholesale' ? 'building' : 'shield'} size={95} /><span>CARE THAT GOES FURTHER</span></div></div>
    </div></section>
    <section className="container service-content"><div className="service-intro"><div><div className="eyebrow"><span /> WORKING TOGETHER</div><h2>{service.heading}</h2><p>{service.intro}</p></div><div className="service-intro-note"><Icon name="shield" size={25} /><span><strong>Thoughtful support, clearly explained.</strong> Services and online enquiries are shown as a frontend preview.</span></div></div>
      <div className="service-steps">{service.points.map(([number, title, description]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      <div className="service-enquiry" id="enquiry"><div className="service-enquiry-copy"><div className="eyebrow"><span /> LET'S GET STARTED</div><h2>{service.formTitle}.</h2><p>Explore the enquiry experience using sample information. This form is a preview and does not send a request.</p><div className="service-notice"><Icon name="lock" size={19} /><span>Please do not enter personal, medical or confidential business information.</span></div></div>
        <form className="service-form" onSubmit={handlePreview} onChange={() => setPreviewed(false)}><label>{service.formLabel}<select name="interest" defaultValue="" required><option value="" disabled>Select an option</option>{service.options.map((option) => <option key={option} value={option}>{option}</option>)}</select></label><label>Sample requirements <span>(optional)</span><textarea name="details" rows="4" placeholder="Add a sample description" /></label><button className="button button-lime" type="submit">Preview enquiry <Icon name="arrow" size={17} /></button>{previewed && <p className="form-message" role="status">This is a frontend preview. Your enquiry has not been sent; online submissions are not connected.</p>}</form>
      </div>
    </section>
  </main>
}

export default ServicePage
