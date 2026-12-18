import { Link } from 'react-router-dom'

import Icon from '@/components/common/Icon'

function CategoriesPage({ status,categories,onBrowse }) {
  return <main className="inner-page">
    <div className="page-banner"><div className="container"><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><strong>Categories</strong></div><div className="eyebrow"><span /> MADE FOR YOUR WELLBEING</div><h1>Care for every need.</h1><p>Explore our range of everyday healthcare essentials and professional supplies.</p></div></div>
    <div className="container category-page-content">
      <div className="section-heading"><div><div className="eyebrow"><span /> SHOP BY CATEGORY</div><h2>Find the care you're looking for.</h2><p>From daily essentials to healthcare solutions for your business.</p></div><Link className="text-link" to="/catalogue" onClick={onBrowse}>View all products <Icon name="arrow" size={17} /></Link></div>
      {!categories.length&&<p>{status||"No categories available."}</p>}<div className="category-page-grid">{categories.map((category, index) => <Link className="category-page-card" key={category.name} to={`/catalogue?category=${encodeURIComponent(category.name)}`} onClick={onBrowse}><span className={`category-icon ${category.color}`}><Icon name={category.icon} size={29} /></span><span className="category-number">0{index + 1}</span><strong>{category.name}</strong><p>{category.detail}</p><span className="category-page-link">Explore category <Icon name="arrow" size={16} /></span></Link>)}</div>
      <div className="catalogue-callout"><span><Icon name="building" size={27} /></span><div><strong>Looking for something for your business?</strong><p>Explore wholesale procurement and regulatory support.</p></div><Link className="text-link" to="/#business">Discover our services <Icon name="arrow" size={16} /></Link></div>
    </div>
  </main>
}

export default CategoriesPage
