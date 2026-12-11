import Icon from '../common/Icon'
import ProductArt from './ProductArt'
import { Link } from 'react-router-dom'

function ProductCard({ product, isFavorite, onToggleFavorite, onAddToCart }) {
  return <article className="product-card">
    <div className="product-image"><span className="product-tag">{product.action === 'prescription' ? 'PRESCRIPTION' : product.action === 'quote' ? 'B2B AVAILABLE' : 'EVERYDAY CARE'}</span><button className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`} aria-label={`${isFavorite ? 'Remove' : 'Add'} ${product.name} ${isFavorite ? 'from' : 'to'} wishlist`} aria-pressed={isFavorite} onClick={() => onToggleFavorite(product.id)}><Icon name="heart" size={19} /></button><ProductArt kind={product.kind} /></div>
    <div className="product-info"><span className="product-brand">{product.brand}</span><h3><Link className="product-detail-link" to={`/products/${product.id}`}>{product.name}</Link></h3><p>{product.size}</p><div className="product-availability"><span /> Example item</div><div className="product-bottom"><span className="product-type">{product.action === 'quote' ? 'Wholesale enquiry' : product.action === 'prescription' ? 'Verification required' : 'Retail enquiry'}</span>{product.action === 'cart' ? <button className="product-action" onClick={() => onAddToCart(product)}>Add to cart <Icon name="plus" size={16} /></button> : <Link className="product-action" to={product.action === 'quote' ? '/services/wholesale#enquiry' : '/prescriptions'}>{product.action === 'quote' ? 'Request a quote' : 'Prescription info'} <Icon name="arrow" size={16} /></Link>}</div></div>
  </article>
}

export default ProductCard
