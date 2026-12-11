import { Link, useParams } from 'react-router-dom'
import Icon from '@/components/common/Icon'
import ProductArt from '@/components/products/ProductArt'
import { products } from '@/data/catalogue'

function ProductPage({ store }) {
  const { id } = useParams()
  const product = products.find((item) => String(item.id) === id)

  if (!product) return <main className="container not-found"><h1>Product not found</h1><p>This example product is not in the catalogue.</p><Link className="button button-lime" to="/catalogue">Browse products <Icon name="arrow" size={16} /></Link></main>

  const favorite = store.favorites.includes(product.id)
  return <main className="inner-page"><div className="container product-detail-page">
    <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/catalogue">Shop products</Link><span>/</span><strong>{product.name}</strong></div>
    <div className="detail-grid"><div className="detail-visual"><span className="product-tag">{product.action === 'prescription' ? 'PRESCRIPTION' : product.action === 'quote' ? 'B2B AVAILABLE' : 'EVERYDAY CARE'}</span><ProductArt kind={product.kind} /><span className="detail-visual-note">ILLUSTRATIVE PRODUCT</span></div>
      <div className="detail-copy"><div className="eyebrow"><span /> {product.brand}</div><h1>{product.name}</h1><p className="detail-subtitle">{product.category} <span>·</span> {product.size}</p><div className="detail-badges"><span><Icon name="shield" size={15} /> Example item</span><span>Details to be confirmed</span></div><div className="detail-divider" /><div className="detail-price">Price on request <small>Pricing is not connected in this preview.</small></div><p className="detail-description">An example from our {product.category.toLowerCase()} collection. Product information, availability and regulatory details will be confirmed when the catalogue is connected.</p><div className="detail-pack"><span>PACK SIZE</span><strong>{product.size}</strong></div><div className="detail-actions">{product.action === 'cart' ? <button className="button button-lime" onClick={() => store.addToCart(product)}>Add to demo cart <Icon name="bag" size={17} /></button> : <Link className="button button-lime" to={product.action === 'quote' ? '/services/wholesale#enquiry' : '/prescriptions'}>{product.action === 'quote' ? 'Request a quote' : 'Prescription information'} <Icon name="arrow" size={17} /></Link>}<button className={`detail-wishlist ${favorite ? 'is-favorite' : ''}`} onClick={() => store.toggleFavorite(product.id)} aria-pressed={favorite} aria-label={`${favorite ? 'Remove from' : 'Add to'} wishlist`}><Icon name="heart" /></button></div><div className="detail-assurance"><Icon name="shield" size={19} /><span><strong>Thoughtful care, every step of the way.</strong><br />For medical advice, please consult a qualified healthcare professional.</span></div></div>
    </div>
    <div className="detail-more"><h2>About this product</h2><p>This listing is a design example, not a live product offer. Please consult a qualified healthcare professional before using any medicine or supplement.</p></div>
  </div></main>
}

export default ProductPage
