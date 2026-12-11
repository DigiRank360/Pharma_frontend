import { Link, useSearchParams } from 'react-router-dom'
import Icon from '@/components/common/Icon'
import ProductCard from '@/components/products/ProductCard'
import { categories, products } from '@/data/catalogue'
import { filterProducts } from '@/utils/catalogue'

function CataloguePage({ store }) {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || 'All'
  const showFavorites = params.get('wishlist') === '1'
  const filtered = filterProducts(products, { category, query: store.query, showFavorites, favorites: store.favorites })

  function selectCategory(name) {
    setParams(name === 'All' ? {} : { category: name })
  }

  return <main className="inner-page catalogue-page">
    <div className="page-banner compact-banner"><div className="container"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><strong>Shop products</strong></div><div className="eyebrow"><span /> YOUR WELLBEING, OUR PRIORITY</div><h1>{showFavorites ? 'Your wishlist.' : 'The care collection.'}</h1><p>Explore healthcare essentials for happier, healthier days.</p></div></div>
    <div className="container catalogue-layout">
      <aside className="catalogue-sidebar" aria-label="Product categories"><div className="sidebar-heading"><strong>Browse by category</strong><Icon name="down" size={17} /></div><button className={category === 'All' && !showFavorites ? 'selected' : ''} onClick={() => selectCategory('All')}>All products <span>{products.length}</span></button>{categories.map((item) => <button key={item.name} className={category === item.name && !showFavorites ? 'selected' : ''} onClick={() => selectCategory(item.name)}>{item.name}<span>{products.filter((product) => product.category === item.name).length}</span></button>)}<div className="sidebar-help"><Icon name="support" size={24} /><strong>Need a little help?</strong><p>Find answers to common questions about our services.</p><Link to="/#insights">Visit our FAQ <Icon name="arrow" size={15} /></Link></div></aside>
      <div className="catalogue-results">
        <div className="catalogue-results-heading"><div><span className="form-eyebrow">EXPLORE THE COLLECTION</span><h2>{showFavorites ? 'Saved products' : category === 'All' ? 'All products' : category}</h2><p>{filtered.length} example {filtered.length === 1 ? 'product' : 'products'} {store.query && <>matching “{store.query}”</>}</p></div><Link to="/categories" className="catalogue-category-link">All categories <Icon name="arrow" size={16} /></Link></div>
        <div className="mobile-category-filter"><label htmlFor="mobile-category">Category</label><select id="mobile-category" value={showFavorites ? 'All' : category} onChange={(event) => selectCategory(event.target.value)}><option value="All">All products</option>{categories.map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}</select></div>
        <div className="demo-banner"><Icon name="shield" size={18} /><span>Illustrative products only. Pricing, availability and regulatory details are not yet connected.</span></div>
        {filtered.length ? <div className="product-grid catalogue-product-grid">{filtered.map((product) => <ProductCard key={product.id} product={product} isFavorite={store.favorites.includes(product.id)} onToggleFavorite={store.toggleFavorite} onAddToCart={store.addToCart} />)}</div> : <div className="empty-state"><Icon name="search" size={26} /><h3>No products found</h3><p>Try a different search or browse all products.</p><button className="text-link" onClick={() => { store.setQuery(''); setParams({}) }}>Clear filters <Icon name="arrow" size={16} /></button></div>}
      </div>
    </div>
  </main>
}

export default CataloguePage
