//src/pages/CataloguePage.jsx

import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Icon from '../components/common/Icon'
import ProductCard from '../components/products/ProductCard'
import { useResource } from '../api/client'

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
  const { products, categories, rows: productRows } = store
  const values = (key) => [...new Set(products.map((p) => p[key]).filter(Boolean))].sort()

  const actionLabels = { cart: 'Add to cart', prescription: 'Prescription required', quote: 'Request a quote' }
  const rowIds = new Map(productRows.map((row) => [row.id, new Set(row.items.map((p) => p.id))]))
  const thresholds = (field, levels, suffix) =>
    levels
      .filter((min) => products.some((p) => p[field] >= min))
      .map((min) => ({ id: String(min), min, label: min + suffix }))

  const filters = {
    row: productRows.map(({ id, title }) => ({ id, label: title })),
    brand: values('brand').map((id) => ({ id, label: id })),
    action: values('action').map((id) => ({ id, label: actionLabels[id] || id })),
    price: [
      { id: 'under-250', label: 'Under ₹250', min: 0, max: 250 },
      { id: '250-499', label: '₹250 – ₹499', min: 250, max: 500 },
      { id: '500-999', label: '₹500 – ₹999', min: 500, max: 1000 },
      { id: '1000-1999', label: '₹1,000 – ₹1,999', min: 1000, max: 2000 },
      { id: '2000-plus', label: '₹2,000+', min: 2000, max: Infinity },
    ].filter((range) => products.some((p) => p.price >= range.min && p.price < range.max)),
    discount: thresholds('discount', [5, 10, 20, 30, 40, 50], '% off or more'),
    rating: thresholds('rating', [4, 4.5, 5], ' & above'),
  }
  const sortOptions = [
    { id: 'relevance', label: 'Relevance' },
    { id: 'price-asc', label: 'Price: low to high' },
    { id: 'price-desc', label: 'Price: high to low' },
    { id: 'discount', label: 'Highest discount' },
    { id: 'rating', label: 'Highest rating' },
  ]

  function matchingProducts(query, saved) {
    const words = (query || '').trim().toLowerCase().split(/\s+/)
    return products.filter((p) => {
      if (saved && !saved.has(String(p.id))) return false
      const text = [p.id, p.name, p.brand, p.category, p.label, p.size, p.specs?.flat().join(' ')]
        .join(' ')
        .toLowerCase()
      return words.every((word) => text.includes(word))
    })
  }

  const SINGLE_KEYS = ['row', 'price', 'discount', 'rating']
  const MULTI_KEYS = ['action', 'brand']

  const readList = (params, key) =>
    [...new Set(params.getAll(key).flatMap((value) => value.split(',')))].filter((id) =>
      filters[key].some((option) => option.id === id),
    )

  function applyFilters(list, params, omit) {
    const ids = rowIds.get(params.get('row'))
    const price = filters.price.find((item) => item.id === params.get('price'))
    const discount = filters.discount.find((item) => item.id === params.get('discount'))
    const rating = filters.rating.find((item) => item.id === params.get('rating'))
    const actions = readList(params, 'action')
    const brands = readList(params, 'brand')

    return list.filter(
      (product) =>
        (!ids || ids.has(product.id)) &&
        (!price || (product.price >= price.min && product.price < price.max)) &&
        (!discount || product.discount >= discount.min) &&
        (!rating || product.rating >= rating.min) &&
        (omit === 'action' || !actions.length || actions.includes(product.action)) &&
        (omit === 'brand' || !brands.length || brands.includes(product.brand)),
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

  const [params, setParams] = useSearchParams()
  const category = categories.find((item) => item.name === params.get('category'))?.name || 'All'
  const detail = useResource(
    category === 'All' ? null : '/categories/' + categories.find((c) => c.name === category)._id,
  )
  const showFavorites = params.get('wishlist') === '1'
  const sort = sortOptions.find((item) => item.id === params.get('sort'))?.id || 'relevance'

  const [openGroup, setOpenGroup] = useState('category')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const groupProps = (id) => ({
    isOpen: openGroup === id,
    onToggle: () => setOpenGroup(openGroup === id ? null : id),
  })

  const saved = new Set(Array.from(store.favorites || [], String))
  const matches = matchingProducts(store.query, showFavorites ? saved : null)
  const base = matches.filter((p) => category === 'All' || p.category === category)
  const categoryPool = applyFilters(matches, params)
  const brandPool = applyFilters(base, params, 'brand')
  const actionPool = applyFilters(base, params, 'action')
  const filtered = sortProducts(applyFilters(base, params), sort)

  const pages = Math.ceil(filtered.length / 12)
  const current = Math.min(pages || 1, Math.max(1, parseInt(params.get('page')) || 1))
  function updateParams(mutate) {
    const next = new URLSearchParams(params)
    next.delete('page')
    mutate(next)
    setParams(next)
  }

  function selectCategory(name) {
    updateParams((next) => {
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
    if (key === 'category') selectCategory('All')
    else if (SINGLE_KEYS.includes(key)) toggleSingle(key, id)
    else toggleMulti(key, id)
  }

  function clearFilters() {
    updateParams((next) => {
      ;['category', ...SINGLE_KEYS, ...MULTI_KEYS].forEach((key) => next.delete(key))
    })
  }

  function changeSort(value) {
    updateParams((next) => {
      if (value === 'relevance') next.delete('sort')
      else next.set('sort', value)
    })
  }

  const activeChips = [
    ...(category === 'All' ? [] : [{ key: 'category', id: category, label: category }]),
    ...SINGLE_KEYS.flatMap((key) => {
      const item = filters[key].find((option) => option.id === params.get(key))
      return item ? [{ key, id: item.id, label: item.label }] : []
    }),
    ...MULTI_KEYS.flatMap((key) =>
      readList(params, key).map((id) => ({
        key,
        id,
        label: filters[key].find((option) => option.id === id)?.label || id,
      })),
    ),
  ]

  return (
    <main className="inner-page catalogue-page">
      <div className="page-banner compact-banner catalogue-page-banner">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <strong>Shop products</strong>
          </div>
          <div className="catalogue-banner-layout">
            <div className="catalogue-banner-copy">
              <div className="eyebrow">
                <span /> YOUR WELLBEING, OUR PRIORITY
              </div>
              <h1>{showFavorites ? 'Your wishlist.' : 'The care collection.'}</h1>
              <p>Explore healthcare essentials for happier, healthier days.</p>
              <a className="catalogue-banner-cta" href="#catalogue-products">
                Explore the collection <Icon name="arrow" size={17} />
              </a>
            </div>
            <div className="catalogue-banner-visual" aria-hidden="true">
              <span className="catalogue-banner-icon">
                <Icon name="leaf" size={27} />
              </span>
              <div>
                <small>CARE, EVERY DAY</small>
                <strong>
                  Thoughtful essentials
                  <br />
                  for healthier routines.
                </strong>
                <span className="catalogue-banner-tags">
                  Health <i /> Wellness <i /> Everyday care
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container catalogue-layout">
        <div className="mobile-category-filter">
          <label htmlFor="mobile-category">Category</label>
          <select id="mobile-category" value={category} onChange={(event) => selectCategory(event.target.value)}>
            <option value="All">All products</option>
            {categories.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            className={`mobile-filter-toggle ${mobileFiltersOpen ? 'is-open' : ''}`}
            aria-expanded={mobileFiltersOpen}
            aria-controls="catalogue-filter-panel"
            onClick={() => setMobileFiltersOpen((open) => !open)}
          >
            <Icon name="menu" size={16} />
            Filters
            {activeChips.length > 0 && <span className="mobile-filter-count">{activeChips.length}</span>}
            <Icon name={mobileFiltersOpen ? 'up' : 'down'} size={14} />
          </button>
        </div>
        <aside
          id="catalogue-filter-panel"
          className={`catalogue-sidebar ${mobileFiltersOpen ? 'is-open' : ''}`}
          aria-label="Product categories"
        >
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
            <span
              style={{
                display: 'inline-flex',
                transition: 'transform 0.25s ease',
                transform: openGroup === 'category' ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            >
              <Icon name="down" size={17} />
            </span>
          </div>
          {openGroup === 'category' && (
            <>
              <button className={category === 'All' ? 'selected' : ''} onClick={() => selectCategory('All')}>
                All products <span>{categoryPool.length}</span>
              </button>
              {categories.map((item) => (
                <button
                  key={item.name}
                  className={category === item.name ? 'selected' : ''}
                  onClick={() => selectCategory(item.name)}
                >
                  {item.name}
                  <span>{categoryPool.filter((product) => product.category === item.name).length}</span>
                </button>
              ))}
            </>
          )}

          <div className="filter-panel" aria-label="Product filters">
            <div className="filter-panel-head">
              <span className="filter-panel-title">
                <Icon name="menu" size={17} /> Filters
                {activeChips.length > 0 && <span className="filter-count">{activeChips.length}</span>}
              </span>
              {activeChips.length > 0 && (
                <button type="button" className="filter-clear" onClick={clearFilters}>
                  Clear all
                </button>
              )}
            </div>

            <FilterGroup title="Collection" {...groupProps('row')}>
              {filters.row.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className={params.get('row') === item.id ? 'filter-chip is-active' : 'filter-chip'}
                  aria-pressed={params.get('row') === item.id}
                  onClick={() => toggleSingle('row', item.id)}
                >
                  {item.label}
                </button>
              ))}
            </FilterGroup>

            <FilterGroup title="Price" {...groupProps('price')}>
              {filters.price.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`filter-chip ${params.get('price') === item.id ? 'is-active' : ''}`}
                  aria-pressed={params.get('price') === item.id}
                  onClick={() => toggleSingle('price', item.id)}
                >
                  {item.label}
                </button>
              ))}
            </FilterGroup>

            <FilterGroup title="Discount" {...groupProps('discount')}>
              {filters.discount.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`filter-chip ${params.get('discount') === item.id ? 'is-active' : ''}`}
                  aria-pressed={params.get('discount') === item.id}
                  onClick={() => toggleSingle('discount', item.id)}
                >
                  {item.label}
                </button>
              ))}
            </FilterGroup>

            <FilterGroup title="Customer rating" {...groupProps('rating')}>
              {filters.rating.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`filter-chip ${params.get('rating') === item.id ? 'is-active' : ''}`}
                  aria-pressed={params.get('rating') === item.id}
                  onClick={() => toggleSingle('rating', item.id)}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#f5a623"
                      d="m12 2.8 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.7 6.1 20.8l1.2-6.5L2.5 9.7l6.6-.9L12 2.8Z"
                    />
                  </svg>
                  {item.label}
                </button>
              ))}
            </FilterGroup>

            <FilterGroup title="Product type" list {...groupProps('action')}>
              {filters.action.map((item) => (
                <label key={item.id} className="filter-option">
                  <input
                    type="checkbox"
                    checked={readList(params, 'action').includes(item.id)}
                    onChange={() => toggleMulti('action', item.id)}
                  />
                  <span className="filter-box">
                    <Icon name="check" size={13} />
                  </span>
                  <span className="filter-option-label">{item.label}</span>
                  <span className="filter-option-count">
                    {actionPool.filter((product) => product.action === item.id).length}
                  </span>
                </label>
              ))}
            </FilterGroup>

            <FilterGroup title="Brand" list {...groupProps('brand')}>
              {filters.brand.map((item) => (
                <label key={item.id} className="filter-option">
                  <input
                    type="checkbox"
                    checked={readList(params, 'brand').includes(item.id)}
                    onChange={() => toggleMulti('brand', item.id)}
                  />
                  <span className="filter-box">
                    <Icon name="check" size={13} />
                  </span>
                  <span className="filter-option-label">{item.label}</span>
                  <span className="filter-option-count">
                    {brandPool.filter((product) => product.brand === item.id).length}
                  </span>
                </label>
              ))}
            </FilterGroup>
          </div>

          {/* <div className="sidebar-help"><Icon name="support" size={24} /><strong>Need a little help?</strong><p>Find answers to common questions about our services.</p><Link to="/#insights">Visit our FAQ <Icon name="arrow" size={15} /></Link></div> */}
        </aside>
        <div className="catalogue-results" id="catalogue-products">
          <div className="catalogue-results-heading">
            <div>
              <span className="form-eyebrow">EXPLORE THE COLLECTION</span>
              <h2>{showFavorites ? 'Saved products' : category === 'All' ? 'All products' : category}</h2>
              <p>
                {filtered.length} {filtered.length === 1 ? 'product' : 'products'}{' '}
                {store.query && <>matching “{store.query}”</>}
              </p>
            </div>
            <div>
              <Link to="/categories" className="catalogue-category-link">
                All categories <Icon name="arrow" size={16} />
              </Link>
              <div className="filter-toolbar">
                <div className="active-chips">
                  {activeChips.map((chip) => (
                    <button
                      key={`${chip.key}-${chip.id}`}
                      type="button"
                      className="active-chip"
                      onClick={() => removeFilter(chip.key, chip.id)}
                      aria-label={`Remove filter ${chip.label}`}
                    >
                      {chip.label} <Icon name="close" size={13} />
                    </button>
                  ))}
                </div>
                <label className="sort-select">
                  <span>Sort by</span>
                  <select value={sort} onChange={(event) => changeSort(event.target.value)}>
                    {sortOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          </div>
          <p>{store.status || detail.error || detail.data?.description}</p>
          {filtered.length ? (
            <div className="product-grid catalogue-product-grid">
              {filtered.slice((current - 1) * 12, current * 12).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isFavorite={saved.has(String(product.id))}
                  onToggleFavorite={store.toggleFavorite}
                  onAddToCart={store.addToCart}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Icon name="search" size={26} />
              <h3>No products found</h3>
              <p>Try a different search or browse all products.</p>
              <button
                className="text-link"
                onClick={() => {
                  store.setQuery('')
                  setParams(showFavorites ? { wishlist: '1' } : {})
                }}
              >
                Clear filters <Icon name="arrow" size={16} />
              </button>
            </div>
          )}
          {pages > 1 && (
            <nav className="filter-pills">
              <button disabled={current === 1} onClick={() => updateParams((n) => n.set('page', current - 1))}>
                Previous
              </button>{' '}
              {current} / {pages}{' '}
              <button disabled={current === pages} onClick={() => updateParams((n) => n.set('page', current + 1))}>
                Next
              </button>
            </nav>
          )}
        </div>
      </div>
    </main>
  )
}

export default CataloguePage
