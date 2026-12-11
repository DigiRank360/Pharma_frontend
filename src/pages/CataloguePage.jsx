//src/pages/CataloguePage.jsx
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Icon from '@/components/common/Icon'
import ProductCard from '@/components/products/ProductCard'
import { categories, products, filters, sortOptions } from '@/data/catalogue'
import { filterProducts } from '@/utils/catalogue'

const SINGLE_KEYS = ['price', 'discount', 'rating']
const MULTI_KEYS = ['action', 'brand']

const readList = (params, key) => (params.get(key) || '').split(',').filter(Boolean)

function applyFilters(list, params) {
  const price = filters.price.find((item) => item.id === params.get('price'))
  const discount = filters.discount.find((item) => item.id === params.get('discount'))
  const rating = filters.rating.find((item) => item.id === params.get('rating'))
  const actions = readList(params, 'action')
  const brands = readList(params, 'brand')

  return list.filter((product) =>
    (!price || (product.price >= price.min && product.price <= price.max)) &&
    (!discount || product.discount >= discount.min) &&
    (!rating || product.rating >= rating.min) &&
    (!actions.length || actions.includes(product.action)) &&
    (!brands.length || brands.includes(product.brand))
  )
}

function sortProducts(list, sort) {
  const copy = [...list]
  if (sort === 'price-asc') return copy.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') return copy.sort((a, b) => b.price - a.price)
  if (sort === 'discount') return copy.sort((a, b) => b.discount - a.discount)
  if (sort === 'rating') return copy.sort((a, b) => b.rating - a.rating)
  return copy
}

function FilterGroup({ title, children, list = false, isOpen = false, onToggle }) {
  return (
    <details className="filter-group" open={isOpen}>
      <summary
        onClick={(event) => {
          event.preventDefault()
          onToggle()
        }}
      >
        {title}
        <Icon name="down" size={15} />
      </summary>
      <div className={`filter-group-body ${list ? 'is-list' : ''}`}>{children}</div>
    </details>
  )
}

function CataloguePage({ store }) {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'All'
  const showFavorites = params.get('wishlist') === '1'
  const sort = params.get('sort') || 'relevance'

  // Ek time par sirf ek group open: 'category' | 'price' | 'discount' | 'rating' | 'action' | 'brand'
  const [openGroup, setOpenGroup] = useState('category')
  const groupProps = (id) => ({
    isOpen: openGroup === id,
    onToggle: () => setOpenGroup(openGroup === id ? null : id),
  })

  const base = filterProducts(products, { category, query: store.query, showFavorites, favorites: store.favorites })
  const filtered = sortProducts(applyFilters(base, params), sort)

  function updateParams(mutate) {
    const next = new URLSearchParams(params)
    mutate(next)
    setParams(next)
  }

  function selectCategory(name) {
    updateParams((next) => {
      next.delete('wishlist')
      if (name === 'All') next.delete('category')
      else next.set('category', name)
    })
  }

  function toggleSingle(key, id) {
    updateParams((next) => {
      if (next.get(key) === id) next.delete(key)
      else next.set(key, id)
    })
  }

  function toggleMulti(key, id) {
    updateParams((next) => {
      const list = readList(next, key)
      const updated = list.includes(id) ? list.filter((item) => item !== id) : [...list, id]
      if (updated.length) next.set(key, updated.join(','))
      else next.delete(key)
    })
  }

  function removeFilter(key, id) {
    if (SINGLE_KEYS.includes(key)) toggleSingle(key, id)
    else toggleMulti(key, id)
  }

  function clearFilters() {
    updateParams((next) => {
      ;[...SINGLE_KEYS, ...MULTI_KEYS].forEach((key) => next.delete(key))
    })
  }

  function changeSort(value) {
    updateParams((next) => {
      if (value === 'relevance') next.delete('sort')
      else next.set('sort', value)
    })
  }

  const activeChips = [
    ...SINGLE_KEYS.flatMap((key) => {
      const item = filters[key].find((option) => option.id === params.get(key))
      return item ? [{ key, id: item.id, label: item.label }] : []
    }),
    ...MULTI_KEYS.flatMap((key) =>
      readList(params, key).map((id) => ({
        key,
        id,
        label: filters[key].find((option) => option.id === id)?.label || id,
      }))
    ),
  ]

  return <main className="inner-page catalogue-page">
    <div className="page-banner compact-banner"><div className="container"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><strong>Shop products</strong></div><div className="eyebrow"><span /> YOUR WELLBEING, OUR PRIORITY</div><h1>{showFavorites ? 'Your wishlist.' : 'The care collection.'}</h1><p>Explore healthcare essentials for happier, healthier days.</p></div></div>
    <div className="container catalogue-layout">
      <aside className="catalogue-sidebar" aria-label="Product categories">
        <div
          className="sidebar-heading"
          role="button"
          tabIndex={0}
          aria-expanded={openGroup === 'category'}
          style={{ cursor: 'pointer' }}
          onClick={groupProps('category').onToggle}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              groupProps('category').onToggle()
            }
          }}
        >
          <strong>Browse by category</strong>
          <span style={{ display: 'inline-flex', transition: 'transform 0.25s ease', transform: openGroup === 'category' ? 'rotate(180deg)' : 'rotate(0deg)' }}>
            <Icon name="down" size={17} />
          </span>
        </div>
        {openGroup === 'category' && <>
          <button className={category === 'All' && !showFavorites ? 'selected' : ''} onClick={() => selectCategory('All')}>All products <span>{products.length}</span></button>
          {categories.map((item) => <button key={item.name} className={category === item.name && !showFavorites ? 'selected' : ''} onClick={() => selectCategory(item.name)}>{item.name}<span>{products.filter((product) => product.category === item.name).length}</span></button>)}
        </>}

        <div className="filter-panel" aria-label="Product filters">
          <div className="filter-panel-head">
            <span className="filter-panel-title">
              <Icon name="menu" size={17} /> Filters
              {activeChips.length > 0 && <span className="filter-count">{activeChips.length}</span>}
            </span>
            {activeChips.length > 0 && <button type="button" className="filter-clear" onClick={clearFilters}>Clear all</button>}
          </div>

          <FilterGroup title="Price" {...groupProps('price')}>
            {filters.price.map((item) => (
              <button key={item.id} type="button" className={`filter-chip ${params.get('price') === item.id ? 'is-active' : ''}`} aria-pressed={params.get('price') === item.id} onClick={() => toggleSingle('price', item.id)}>{item.label}</button>
            ))}
          </FilterGroup>

          <FilterGroup title="Discount" {...groupProps('discount')}>
            {filters.discount.map((item) => (
              <button key={item.id} type="button" className={`filter-chip ${params.get('discount') === item.id ? 'is-active' : ''}`} aria-pressed={params.get('discount') === item.id} onClick={() => toggleSingle('discount', item.id)}>{item.label}</button>
            ))}
          </FilterGroup>

          <FilterGroup title="Customer rating" {...groupProps('rating')}>
            {filters.rating.map((item) => (
              <button key={item.id} type="button" className={`filter-chip ${params.get('rating') === item.id ? 'is-active' : ''}`} aria-pressed={params.get('rating') === item.id} onClick={() => toggleSingle('rating', item.id)}>
                <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true"><path fill="#f5a623" d="m12 2.8 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.7 6.1 20.8l1.2-6.5L2.5 9.7l6.6-.9L12 2.8Z" /></svg>
                {item.label}
              </button>
            ))}
          </FilterGroup>

          <FilterGroup title="Product type" list {...groupProps('action')}>
            {filters.action.map((item) => (
              <label key={item.id} className="filter-option">
                <input type="checkbox" checked={readList(params, 'action').includes(item.id)} onChange={() => toggleMulti('action', item.id)} />
                <span className="filter-box"><Icon name="check" size={13} /></span>
                <span className="filter-option-label">{item.label}</span>
                <span className="filter-option-count">{products.filter((product) => product.action === item.id).length}</span>
              </label>
            ))}
          </FilterGroup>

          <FilterGroup title="Brand" list {...groupProps('brand')}>
            {filters.brand.map((item) => (
              <label key={item.id} className="filter-option">
                <input type="checkbox" checked={readList(params, 'brand').includes(item.id)} onChange={() => toggleMulti('brand', item.id)} />
                <span className="filter-box"><Icon name="check" size={13} /></span>
                <span className="filter-option-label">{item.label}</span>
                <span className="filter-option-count">{products.filter((product) => product.brand === item.id).length}</span>
              </label>
            ))}
          </FilterGroup>
        </div>

        {/* <div className="sidebar-help"><Icon name="support" size={24} /><strong>Need a little help?</strong><p>Find answers to common questions about our services.</p><Link to="/#insights">Visit our FAQ <Icon name="arrow" size={15} /></Link></div> */}
      </aside>
      <div className="catalogue-results">
        <div className="catalogue-results-heading"><div><span className="form-eyebrow">EXPLORE THE COLLECTION</span><h2>{showFavorites ? 'Saved products' : category === 'All' ? 'All products' : category}</h2><p>{filtered.length} example {filtered.length === 1 ? 'product' : 'products'} {store.query && <>matching “{store.query}”</>}</p></div><Link to="/categories" className="catalogue-category-link">All categories <Icon name="arrow" size={16} /></Link></div>
        <div className="mobile-category-filter"><label htmlFor="mobile-category">Category</label><select id="mobile-category" value={showFavorites ? 'All' : category} onChange={(event) => selectCategory(event.target.value)}><option value="All">All products</option>{categories.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}</select></div>

        <div className="filter-toolbar">
          <div className="active-chips">
            {activeChips.map((chip) => (
              <button key={`${chip.key}-${chip.id}`} type="button" className="active-chip" onClick={() => removeFilter(chip.key, chip.id)} aria-label={`Remove filter ${chip.label}`}>
                {chip.label} <Icon name="close" size={13} />
              </button>
            ))}
          </div>
          <label className="sort-select">
            <span>Sort by</span>
            <select value={sort} onChange={(event) => changeSort(event.target.value)}>
              {sortOptions.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
            </select>
          </label>
        </div>

        <div className="demo-banner"><Icon name="shield" size={18} /><span>Illustrative products only. Pricing, availability and regulatory details are not yet connected.</span></div>
        {filtered.length ? <div className="product-grid catalogue-product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} isFavorite={store.favorites.includes(product.id)} onToggleFavorite={store.toggleFavorite} onAddToCart={store.addToCart} />)}</div> : <div className="empty-state"><Icon name="search" size={26} /><h3>No products found</h3><p>Try a different search or browse all products.</p><button className="text-link" onClick={() => { store.setQuery(''); setParams({}) }}>Clear filters <Icon name="arrow" size={16} /></button></div>}
      </div>
    </div>
  </main>
}

export default CataloguePage