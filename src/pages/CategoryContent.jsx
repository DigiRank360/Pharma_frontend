import FAQ from '@/components/common/FAQ'
import brandIcon from '@/assets/logo/royal-africa-pharma-logo.png'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiBriefcase, FiHome, FiTruck, FiUsers } from 'react-icons/fi'
import ProductCard from '@/components/products/ProductCard'
import { productRows } from '@/data/products'
import content from '@/data/categoryContent.json'
import CategoryEnquiry from './CategoryEnquiry'
import './CategoryContent.css'

const icons = [FiHome, FiBriefcase, FiTruck, FiUsers]
const rows = new Map(productRows.map(row => [row.id, row.items]))

function groupsFor(category) {
  return content[category].groups.map(([id, title, description]) => ({
    id, title, description,
    items: rows.get(id)?.filter(item => item.category === category) ?? [],
  })).filter(group => group.items.length)
}

function Photo({ image: [file, alt] }) {
  return <img src={`/categories/${file}.jpg`} width="1000" height="750" alt={alt} loading="lazy" />
}

function Actions({ labels, url, onBrowse, onEnquire }) {
  return <div className="cc-actions">
    <Link to={url} onClick={onBrowse}>{labels[0]} <FiArrowRight aria-hidden="true" /></Link>
    <button type="button" onClick={onEnquire} aria-haspopup="dialog">{labels[1]}</button>
  </div>
}

function CategoryGrid({ groups, url, onBrowse }) {
  return <div className="cc-grid">
    {groups.map(({ id, title, description, items }) =>
      <Link key={id} to={url + '&row=' + id} onClick={onBrowse} className="cc-group">
        <img loading="lazy" width="400" height="300" alt={items[0].name} src={items[0].image} />
        <h3>{title}</h3>
        <p>{description}</p>
        <span>Explore Products <FiArrowRight aria-hidden="true" /></span>
      </Link>
    )}
  </div>
}

function ProductGrid({ groups, store, onEnquire }) {
  // Represent each group before filling the remaining slots. Rows can share IDs.
  const selected = new Map()
  for (let i = 0; groups.some(group => group.items[i]) && selected.size < 8; i++) {
    for (const group of groups) {
      const item = group.items[i]
      if (item && selected.size < 8) selected.set(item.id, item)
    }
  }
  return <div className="cc-products">
    {[...selected.values()].map(product => (
      <ProductCard key={product.id} product={product} categoryView onRequestQuote={onEnquire}
        isFavorite={store.favorites.includes(product.id)}
        onToggleFavorite={store.toggleFavorite} onAddToCart={store.addToCart} />
    ))}
  </div>
}

function Audience({ page }) {
  return <section className={page.lifestyle ? 'cc-split cc-lifestyle' : ''}>
    {page.lifestyle && <Photo image={page.lifestyle} />}
    <div>
      <h2>{page.audience}</h2>
      <div className={page.lifestyle ? 'cc-stack' : 'cc-grid'}>
        {page.audienceItems.map(([title, text, file, alt], i) => {
          const Symbol = icons[i]
          return <article key={title} className={file || page.lifestyle ? '' : 'cc-sector'}>
            {file && <Photo image={[file, alt]} />}
            {!file && !page.lifestyle && <Symbol size={24} aria-hidden="true" />}
            <h3>{title}</h3><p>{text}</p>
          </article>
        })}
      </div>
    </div>
  </section>
}

function Guidance({ page }) {
  return <section className="cc-split cc-guide">
    {page.editorial && <Photo image={page.editorial} />}
    <div>
      <h2>{page.info}</h2>
      {page.notice && <p>{page.notice}</p>}
    </div>
    {page.editorial ? <div>
      {page.guidance.map(text => <p key={text}>{text}</p>)}
      <a href="https://nafdac.gov.ng/">Visit NAFDAC <FiArrowRight aria-hidden="true" /></a>
    </div> : <ul>{page.guidance.map(text => <li key={text}>{text}</li>)}</ul>}
  </section>
}

export default function CategoryContent({ category, store, onBrowse }) {
  const dialog = useRef(null)
  const showEnquiry = () => dialog.current.showModal()
  const page = content[category]
  const groups = groupsFor(category)
  const url = '/catalogue?category=' + encodeURIComponent(category)
  useEffect(() => {
    const meta = document.querySelector('meta[name="description"]')
    const previous = { title: document.title, description: meta.content }
    document.title = page.title + ' | Royal African Pharma Limited'
    meta.content = page.intro[0]
    return () => {
      document.title = previous.title
      meta.content = previous.description
    }
  }, [page])

  return <div className="category-content">
    <link rel="icon" href={brandIcon} />
    <CategoryEnquiry dialog={dialog} category={category} />
    <section className="cc-split">
      <div>
        <div className="service-kicker">{page.eyebrow}</div>
        <h2>{page.heading}</h2>
        {page.intro.map(text => <p key={text}>{text}</p>)}
        <Actions onEnquire={showEnquiry} labels={page.actions} url={url} onBrowse={onBrowse} />
      </div>
      <Photo image={page.photo} />
    </section>
    <section className="cc-collections">
      <h2>{page.categories}</h2>
      {category === 'Medicines' && <p>Discover pharmaceutical product categories for different healthcare requirements.</p>}
      <CategoryGrid groups={groups} url={url} onBrowse={onBrowse} />
    </section>
    <section>
      <h2>{page.products}</h2>
      <p>Packaging is illustrative. Confirm availability and local pricing before ordering.</p>
      <ProductGrid onEnquire={showEnquiry} groups={groups} store={store} />
      <Link className="cc-more" to={url} onClick={onBrowse}>{page.view} <FiArrowRight aria-hidden="true" /></Link>
    </section>
    <Audience page={page} />
    <Guidance page={page} />
    <FAQ questions={page.faq} />
    <section className="cc-final">
      <h2>{page.cta}</h2><p>{page.description}</p>
      <Actions onEnquire={showEnquiry} labels={page.buttons} url={url} onBrowse={onBrowse} />
    </section>
  </div>
}
