import logo from '@/assets/logo/royal-africa-pharma-logo.png'
import { Link } from 'react-router-dom'
import Icon from '@/components/common/Icon'

import { lazy, Suspense } from 'react'
import CategoryContent from './CategoryContent'
import NafdacGuide from './NafdacGuide'
import './ServicePage.css'

const JoinUsContent = lazy(() => import('./JoinUsContent'))

const services = {
  wholesale: {
    label: 'Wholesale & B2B', icon: 'building',
    eyebrow: 'FOR HEALTHCARE BUSINESSES',
    title: 'Better care starts with better supply.',
    description: 'Explore procurement support for pharmacies, hospitals and healthcare organisations.',
    heading: 'A dependable approach to procurement.',
    intro: 'From everyday essentials to medical equipment, discover how our wholesale service is designed to support your organisation.',
    points: [
      ['Tell us what you need', 'Share the types of products and quantities your organisation is looking for.'],
      ['Discuss your requirements', 'Product availability, specifications and pricing can be confirmed as part of an enquiry.'],
      ['Plan your procurement', 'Review the next steps with the team before making a purchasing decision.'],
    ],
    formTitle: 'Preview a wholesale enquiry',
    formLabel: 'Type of requirement',
    options: ['Medicines and pharmacy essentials', 'Medical or dental equipment', 'Personal care and hygiene', 'Other wholesale requirement'],
  },
  regulatory: {
    label: 'Regulatory consultancy', icon: 'shield',
    eyebrow: 'REGULATORY CONSULTANCY',
    title: 'Confidence at every step.',
    description: 'Explore support for product registration and regulatory compliance in Nigeria.',
    heading: 'Guidance for your product journey.',
    intro: 'Understand the information you may need when discussing NAFDAC product registration and compliance support.',
    points: [
      ['Describe your product', 'Identify the product category and the stage of your registration journey.'],
      ['Review your requirements', 'Discuss relevant documentation and regulatory questions with a qualified advisor.'],
      ['Understand next steps', 'Clarify the applicable process and requirements before proceeding.'],
    ],
    formTitle: 'Preview a consultancy enquiry',
    formLabel: 'Area of interest',
    options: ['Product registration', 'Regulatory documentation', 'Compliance assistance', 'Other regulatory question'],
  },
}

function ServicePage({ kind, page, store, onBrowse }) {
  const service = page ?? services[kind]
  const isNafdac = service.path === '/services/nafdac'
  const group = service.path?.startsWith('/join-us/') ? 'Join Us' : 'Services'

  return <main className="service-page">
    {group === 'Join Us' && <link rel="icon" href={logo} />}
    <section className="service-hero">
      <div className="service-wrap">
        <div role="navigation" className="service-trail" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <span aria-current="page">{service.label}</span>
        </div>
        <div className="service-hero-layout">
          <div>
            <div className="service-kicker">{service.eyebrow ?? group}</div>
            <h1>{service.title}</h1>
            <p>{service.description}</p>
            {isNafdac
              ? <a className="service-cta" href="#registration">Explore the 12 steps <Icon name="down" size={20} /></a>
              : service.category
              ? <Link className="service-cta" onClick={onBrowse} to={'/catalogue?category=' + encodeURIComponent(service.category)}>Browse {service.label} <Icon name="arrow" size={18} /></Link>
              : <a className="service-cta" href="#enquiry">Preview enquiry <Icon name="arrow" size={18} /></a>}
          </div>
          <div className="service-symbol" aria-hidden="true"><Icon name={service.icon} size={84} /></div>
        </div>
      </div>
    </section>
    {group === 'Join Us' ? (
      <Suspense fallback={<p className="service-wrap" role="status">Loading opportunities…</p>}>
        <JoinUsContent key={service.path} kind={service.path.split('/').pop()} onBrowse={onBrowse} />
      </Suspense>
    ) : service.category ? (
      <CategoryContent category={service.category} store={store} onBrowse={onBrowse} />
    ) : <section className="service-wrap service-content">
      {isNafdac && <NafdacGuide />}
      <h2>{service.heading}</h2>
      {service.intro && <p>{service.intro}</p>}
      <div className="service-steps">
        {service.points.map(([title, description], index) => (
          <article key={title}>
            <span>0{index + 1}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>

    </section>}
  </main>
}

export default ServicePage
