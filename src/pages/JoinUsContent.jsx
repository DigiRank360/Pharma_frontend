import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiBox, FiBriefcase, FiGlobe, FiMessageSquare, FiTruck, FiUsers, FiVideo } from 'react-icons/fi'
import ApplicationForm from '@/components/join-us/ApplicationForm'
import FAQ from '@/components/common/FAQ'
import { pages, categories } from '@/data/joinUs.json'
import { servicePages } from '@/data/servicePages'
import { productRows } from '@/data/products'
import './JoinUsContent.css'

const photos = {
  partnership: 'Business professionals reviewing a proposal together',
  meeting: 'A team reviewing charts around a meeting table',
  dealership: 'Distribution staff walking through warehouse aisles',
  inventory: 'A warehouse worker checking stock on a shelf',
  retail: 'A pharmacist checking medicine packaging at a pharmacy',
  stock: 'Checking a product against the pharmacy shelf selection',
  affiliate: 'A digital creator recording a podcast with headphones and microphone',
  digital: 'A professional working at a computer in a bright office',
}
const features = { partnership: 'meeting', dealership: 'inventory', retail: 'stock', affiliate: 'digital' }
const symbols = {
  partnership: [FiBox, FiUsers, FiTruck, FiBriefcase],
  dealership: [FiBox, FiGlobe, FiTruck, FiBriefcase],
  affiliate: [FiGlobe, FiVideo, FiUsers, FiMessageSquare],
}
const retailImages = [
  ['pharmacy', 'Pharmacy shelves and dispensary counter'],
  ['nutrition', 'Fresh produce and a varied meal'],
  ['equipment', 'Clinical equipment in a treatment room'],
  ['consultation', 'A pharmacist discussing a product with a customer'],
]
const products = ['prescription', 'vitamins', 'medical-devices'].map((row, i) => {
  const product = productRows.find(group => group.id === row).items[0]
  const service = servicePages.find(item => item.category === product.category)
  return { product, path: service.path, title: categories[i][0], description: categories[i][1] }
})

function Photo({ id }) {
  return <img src={`/join-us/${id}.jpg`} width="1000" height="750" alt={photos[id]} loading="lazy" />
}

function Actions({ kind, page, onBrowse, final }) {
  const target = kind === 'affiliate' ? '#process' : kind === 'dealership' ? '#ranges' : '/catalogue'
  return <div className="ju-actions">
    <a className="service-cta" href="#enquiry">{page.apply} <FiArrowRight aria-hidden="true" /></a>
    {final && kind !== 'retail' ? <a href="#questions">Read FAQs</a>
      : target.startsWith('#') ? <a href={target}>{page.browse}</a>
      : <Link to={target} onClick={onBrowse}>{final ? 'Browse Product Catalogue' : page.browse}</Link>}
  </div>
}

function Categories({ heading }) {
  return <section id="ranges"><h2>{heading}</h2>
    <div className="ju-ranges">{products.map(({ product, path, title, description }) =>
      <Link key={path} to={path}>
        <img src={product.image} width="400" height="300" alt={product.name} loading="lazy" />
        <h3>{title}</h3><p>{description}</p>
        <span>Explore Products <FiArrowRight aria-hidden="true" /></span>
      </Link>)}</div>
  </section>
}

function Section({ section, kind }) {
  const { heading, items, description, copy } = section
  if (section.kind === 'categories') return <Categories heading={heading} />
  if (section.kind === 'process') return <section id="process"><h2>{heading}</h2>
    <ol className="ju-process">{items.map(([title, text], i) =>
      <li key={title}><span aria-hidden="true">0{i + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
  </section>
  if (section.kind === 'list') return <section className="ju-split ju-list">
    {kind === 'dealership' && <Photo id="inventory" />}
    <div>
      <h2>{heading}</h2>
      {description && <p>{description}</p>}
      {copy?.map(text => <p key={text}>{text}</p>)}
    </div>
    <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
  </section>
  const feature = section.kind === 'feature'
  return <section className={feature ? 'ju-split ju-feature' : ''}>
    {feature && <Photo id={features[kind]} />}
    <div>
      <h2>{heading}</h2>{description && <p>{description}</p>}
      <div className={feature ? 'ju-points' : 'ju-cards'}>
        {items.map(([title, text], i) => {
          const Symbol = symbols[kind]?.[i]
          return <article key={title}>
            {!feature && (Symbol ? <Symbol aria-hidden="true" size={24} /> :
              <img width="400" height="300" src={`/categories/${retailImages[i][0]}.jpg`} loading="lazy" alt={retailImages[i][1]} />)}
            <h3>{title}</h3><p>{text}</p>
          </article>
        })}
      </div>
    </div>
  </section>
}

export default function JoinUsContent({ kind, onBrowse }) {
  const page = pages[kind]
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]')
    const previous = { title: document.title, description: meta.content }
    document.title = page.title + ' | Royal African Pharma Limited'
    meta.content = page.meta
    // Direct links can arrive before this route's content finishes loading.
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    return () => {
      document.title = previous.title
      meta.content = previous.description
    }
  }, [page])
  return <div className="join-content">
    <section className="ju-split">
      <div>
        <div className="service-kicker">{page.eyebrow}</div>
        <h2>{page.heading}</h2>
        {page.intro.map(text => <p key={text}>{text}</p>)}
        <Actions kind={kind} page={page} onBrowse={onBrowse} />
      </div>
      <Photo id={kind} />
    </section>
    {page.sections.map(section => <Section key={section.heading} section={section} kind={kind} />)}
    <ApplicationForm kind={kind} copy={page.form} />
    <div id="questions"><FAQ questions={page.faq} /></div>
    <section className="ju-final">
      <h2>{page.cta}</h2><p>{page.closing}</p>
      <Actions final kind={kind} page={page} onBrowse={onBrowse} />
    </section>
  </div>
}
