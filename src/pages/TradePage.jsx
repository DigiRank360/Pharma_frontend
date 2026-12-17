import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiArrowDownLeft, FiArrowUpRight, FiGlobe, FiPlus } from 'react-icons/fi'
import data from '../data/trade.json'
import './TradePage.css'

function Copy({ section }) {
  return section.copy?.map(text => <p key={text}>{text}</p>)
}

function Heading({ section }) {
  return <>
    {section.heading && <div className="service-kicker">{section.title}</div>}
    <h2>{section.heading || section.title}</h2>
    <Copy section={section} />
  </>
}

function Checklist({ section }) {
  return <ul>{section.list.map(text => <li key={text}>{text}</li>)}</ul>
}

function Cards({ section }) {
  return <div className="trade-cards">{section.items.map(([label, text]) =>
    <article key={label}><h3>{label}</h3><p>{text}</p></article>)}</div>
}

function TradeForm() {
  return <section id="quotation" className="trade-form">
    <Heading section={data.form} />
    
  </section>
}

export default function TradePage() {
  const [direction, setDirection] = useState('imports')
  useEffect(() => {
    const description = document.querySelector('meta[name="description"]')
    const original = description.content
    const title = document.title
    description.content = data.seo['Meta Description']
    document.title = data.seo['Page Title']
    return () => {
      description.content = original
      document.title = title
    }
  }, [])

  return <main className="service-page trade-page">
    <meta name="keywords" content={data.seo['SEO Keywords']} />
    <section className="service-hero">
      <div className="service-wrap">
        <div className="service-trail"><Link to="/">Home</Link> / Exports/Imports</div>
        <div className="service-hero-layout">
          <div>
            <div className="service-kicker">Pharmaceutical Import &amp; Export</div>
            <h1>{data.hero.title}</h1>
            <p>{data.hero.copy[0]}</p>
            <div className="trade-actions">
              <a href="#quotation" className="service-cta">Request a Quotation <FiArrowRight /></a>
              <a href="#partners" className="service-cta">Become a Business Partner</a>
            </div>
          </div>
          <div className="service-symbol" aria-hidden="true"><FiGlobe size={94} strokeWidth={1.2} /></div>
        </div>
      </div>
    </section>
    <div className="service-wrap trade-body">
      <section className="trade-about">
        <div><div className="service-kicker">{data.about.title}</div><h2>{data.about.heading}</h2><p>{data.hero.copy[1]}</p></div>
        <div><Copy section={data.about} /></div>
      </section>
      <section id="trade-services">
        <div className="trade-switch">
          {['imports', 'exports'].map(key => <button key={key} aria-pressed={direction === key} onClick={() => setDirection(key)}>
            {key === 'imports' ? <FiArrowDownLeft /> : <FiArrowUpRight />}{data[key].title}
          </button>)}
        </div>
        <h2>{data[direction].heading}</h2>
        <Copy section={data[direction]} />
        <Cards section={data[direction]} />
      </section>
      <section className="trade-markets"><Heading section={data.markets} /><Cards section={data.markets} /></section>
      <section><Heading section={data.products} /><Checklist section={data.products} /></section>
      <section className="trade-panels">
        {[data.quality, data.logistics].map(section => <article key={section.title}>
          <div className="service-kicker">{section.title}</div><h2>{section.heading}</h2>
          <p>{section.copy[0]}</p><Checklist section={section} /><p>{section.copy.at(-1)}</p>
        </article>)}
      </section>
      <section className="trade-process"><Heading section={data.process} /><Cards section={data.process} /></section>
      <section className="trade-about"><div><Heading section={data.mission} /></div>
        <div><h3>Our key objectives</h3><Checklist section={data.mission} /></div>
      </section>
      {[data.clients, data.reasons].map(section => <section key={section.title}>
        <Heading section={section} /><Cards section={section} />
      </section>)}
      <section className="trade-about trade-markets" id="partners">
        <div><Heading section={data.partners} /><Link className="service-cta" to="/join-us/partnership">Become a Partner <FiArrowRight /></Link></div>
        <div><h3>Partnership opportunities</h3><Checklist section={data.partners} /></div>
      </section>
      <TradeForm />
      <section><Heading section={data.faq} />
        {data.faq.items.map(([question, answer]) => <details key={question}>
          <summary>{question}<FiPlus /></summary><p>{answer}</p>
        </details>)}
      </section>
      <section className="trade-markets">
        <Heading section={data.closing} />
        <p><strong>Royal African Pharma Limited</strong> · Healthier Africa, Brighter Tomorrow.</p>
        <div className="trade-actions"><a className="service-cta" href="#quotation">Contact Our Team</a>
          <a className="service-cta" href="#quotation">Request a Quote <FiArrowRight /></a></div>
      </section>
    </div>
  </main>
}
