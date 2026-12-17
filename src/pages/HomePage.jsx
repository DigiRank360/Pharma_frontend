//src/pages/HomePage.jsx
import Icon from '@/components/common/Icon'
import { ProductSlider } from '@/components/products/ProductCard'
import HeroBanner from '@/components/home/HeroBanner'
import { categories } from '@/data/catalogue'
import { Link } from 'react-router-dom'
import RowProduct from '@/components/products/RowProduct'

function HomePage({ store }) {
  const {
    setQuery, category, setCategory, favorites, showFavorites, setShowFavorites,
    filteredProducts, toggleFavorite, addToCart,
  } = store

  return <main className="home-page">
      <div className="home-intro">
        <HeroBanner onBrowse={() => setQuery('')} />

        <section className="trust-bar" aria-label="Our commitments"><div className="container trust-inner">
          <div className="trust-item"><span><Icon name="shield" size={25} /></span><div><strong>Quality-focused care</strong><small>Healthcare essentials, thoughtfully sourced</small></div></div>
          <div className="trust-item"><span><Icon name="truck" size={25} /></span><div><strong>Serving across Nigeria</strong><small>Supporting individuals and businesses</small></div></div>
          <div className="trust-item"><span><Icon name="support" size={25} /></span><div><strong>Here to help</strong><small>Guidance for your healthcare needs</small></div></div>
        </div></section>
      </div>

      <section className="section categories-section" id="categories"><div className="container">
        <div className="section-heading"><div><div className="eyebrow"><span /> EXPLORE OUR RANGE</div><h2>Care for every need.</h2><p>Thoughtfully selected essentials for healthier communities.</p></div><Link className="text-link" to="/catalogue" onClick={() => setQuery('')}>View all products <Icon name="arrow" size={17} /></Link></div>
        <div className="categories-grid">{categories.map((item, index) => <Link key={item.name} className="category-card" to={`/catalogue?category=${encodeURIComponent(item.name)}`} onClick={() => setQuery('')}><span className={`category-icon ${item.color}`}><Icon name={item.icon} size={28} /></span><span className="category-number">0{index + 1}</span><strong>{item.name}</strong><small>{item.detail}</small><span className="category-arrow"><Icon name="arrow" size={17} /></span></Link>)}</div>
      </div></section>

      <section className="section products-section" id="products"><div className="container">
        <div className="section-heading product-heading"><div><div className="eyebrow"><span /> THE EVERYDAY ESSENTIALS</div><h2>{showFavorites ? 'Your saved products.' : 'A little care goes a long way.'}</h2><p>Explore a selection of healthcare essentials for every day.</p></div><Link className="text-link" to="/categories" onClick={() => setQuery('')}>Explore categories <Icon name="arrow" size={17} /></Link></div>
        <div className="product-toolbar"><div className="filter-pills" aria-label="Filter products"><button className={category === 'All' && !showFavorites ? 'active' : ''} onClick={() => { setCategory('All'); setShowFavorites(false); setQuery('') }}>All products</button>{categories.slice(0, 3).map((item) => <button key={item.name} className={category === item.name && !showFavorites ? 'active' : ''} onClick={() => { setCategory(item.name); setShowFavorites(false); setQuery('') }}>{item.name}</button>)}</div><span className="demo-label">Illustrative products · not available to purchase</span></div>

        {filteredProducts.length
          ? <ProductSlider
              products={filteredProducts}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onAddToCart={addToCart}
            />
          : <div className="empty-state"><Icon name="search" size={26} /><h3>No products found</h3><p>Try a different search or browse all products.</p><button className="text-link" onClick={() => { setQuery(''); setCategory('All'); setShowFavorites(false) }}>Clear filters <Icon name="arrow" size={16} /></button></div>}

        <p className="catalogue-disclaimer">Product examples are for illustration only. Pricing, availability and regulatory details will be confirmed when the catalogue is connected.</p>
      </div></section>

      <RowProduct
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
        onAddToCart={addToCart}
      />

      <section className="prescription-section" id="prescription"><div className="container prescription-inner"><div className="prescription-icon"><Icon name="file" size={32} /></div><div className="prescription-copy"><div className="eyebrow light-eyebrow"><span /> PHARMACY SUPPORT</div><h2>Have a prescription?</h2><p>Your health deserves a little extra care. Learn how prescription requests will be reviewed by a pharmacist.</p></div><div className="prescription-steps"><div><span>01</span><strong>Prepare</strong><small>Have a valid prescription ready</small></div><div><span>02</span><strong>Review</strong><small>A pharmacist verifies your request</small></div><div><span>03</span><strong>Next steps</strong><small>Receive guidance on your order</small></div></div><Link className="button button-white" to="/prescriptions">Prescription guidance <Icon name="arrow" size={17} /></Link></div></section>

      <section className="section business-section" id="business"><div className="container"><div className="section-heading"><div><div className="eyebrow"><span /> BETTER HEALTH, TOGETHER</div><h2>More than a pharmacy.</h2><p>Practical support for the people and businesses moving healthcare forward.</p></div></div>
        <div className="business-grid"><article className="business-card wholesale-card"><div className="business-card-content"><span className="business-icon"><Icon name="building" size={25} /></span><div className="eyebrow light-eyebrow"><span /> FOR HEALTHCARE BUSINESSES</div><h3>Better care starts<br />with better supply.</h3><p>Supporting pharmacies, hospitals and healthcare providers with their procurement needs.</p><Link className="inline-button light-link" to="/services/wholesale">Explore wholesale <Icon name="arrow" size={17} /></Link></div><div className="business-decoration"><span>✚</span></div></article>
          <article className="business-card regulatory-card"><div className="business-card-content"><span className="business-icon"><Icon name="shield" size={25} /></span><div className="eyebrow"><span /> REGULATORY CONSULTANCY</div><h3>Confidence at<br />every step.</h3><p>Explore support for NAFDAC product registration and regulatory compliance in Nigeria.</p><Link className="inline-button" to="/services/regulatory">Explore our services <Icon name="arrow" size={17} /></Link></div><div className="regulatory-decoration"><Icon name="shield" size={130} /></div></article></div>
      </div></section>

      <section className="insights-section" id="insights"><div className="container insights-inner"><div><div className="eyebrow"><span /> KNOWLEDGE IS CARE</div><h2>A healthier tomorrow<br />starts with today.</h2><p>Small steps, reliable information and the right support can make all the difference.</p><Link className="text-link resources-link" to="/resources">Explore health resources <Icon name="arrow" size={17} /></Link></div><div className="faq-list"><details><summary>How do prescription orders work? <Icon name="plus" size={18} /></summary><p>Prescription medicines require a valid prescription and pharmacist review. Secure online submission is not yet available.</p></details><details><summary>Do you support wholesale customers? <Icon name="plus" size={18} /></summary><p>Our wholesale service is designed for pharmacies, hospitals and other healthcare businesses. Online enquiries are coming soon.</p></details><details><summary>Can I enquire about regulatory support? <Icon name="plus" size={18} /></summary><p>Our regulatory consultancy is intended to support product registration and compliance enquiries. Online enquiries are coming soon.</p></details></div></div></section>
    </main>
}

export default HomePage