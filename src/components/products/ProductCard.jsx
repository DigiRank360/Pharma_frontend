
import { useState } from 'react'
import Icon from '../common/Icon'
import { Link } from 'react-router-dom'

const inr = (value) => `₹${Number(value).toLocaleString('en-IN')}`

function ProductCard({ product, isFavorite, onToggleFavorite, onAddToCart }) {
  const [imageFailed, setImageFailed] = useState(false)
  const fallbackIcon = 'pill'

  return <article className="product-card">
    <div className="product-image">
      {product.image && !imageFailed
        ? <img src={product.image} alt={product.name} loading="lazy" onError={() => setImageFailed(true)} style={{ position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    
    boxSizing: 'border-box' }} />
        : <Icon name={fallbackIcon} size={64} />}

      <span className="product-tag">{product.label}</span>

      {product.discount > 0 && (
        <span style={{ position: 'absolute', left: 12, bottom: 12, background: '#e60000', color: '#fff', fontSize: 11, fontWeight: 700, padding: '5px 9px', borderRadius: 4, lineHeight: 1 }}>
          -{product.discount}%
        </span>
      )}

      <button className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`} aria-label={`${isFavorite ? 'Remove' : 'Add'} ${product.name} ${isFavorite ? 'from' : 'to'} wishlist`} aria-pressed={isFavorite} onClick={() => onToggleFavorite(product.id)}>
        <Icon name="heart" size={19} />
      </button>
    </div>

    <div className="product-info">
      <span className="product-brand">{product.brand}</span>

      <h3>
        <Link className="product-detail-link" to={`/products/${product.id}`}>
          {product.name}
        </Link>
      </h3>

      <p>{product.size}</p>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, margin: '8px 0' }}>
        <div>
          <strong style={{ fontSize: 16 }}>{inr(product.price)}</strong>
          {product.originalPrice > product.price && (
            <span style={{ marginLeft: 8, fontSize: 12, opacity: 0.55, textDecoration: 'line-through' }}>
              {inr(product.originalPrice)}
            </span>
          )}
        </div>

        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700 }}>
          <svg width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#f5a623" d="m12 2.8 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.7 6.1 20.8l1.2-6.5L2.5 9.7l6.6-.9L12 2.8Z" />
          </svg>
          {Number(product.rating || 0).toFixed(1)}
        </span>
      </div>

      <div className="product-bottom">
        <span className="product-type">
          {product.action === 'quote' ? 'Wholesale enquiry' : product.action === 'prescription' ? 'Verification required' : 'Retail enquiry'}
        </span>

        {product.action === 'cart'
          ? <button className="product-action" onClick={() => onAddToCart(product)}>Add to cart <Icon name="plus" size={16} /></button>
          : <Link className="product-action" to={product.action === 'quote' ? '/services/wholesale#enquiry' : '/prescriptions'}>{product.action === 'quote' ? 'Request a quote' : 'Prescription info'} <Icon name="arrow" size={16} /></Link>}
      </div>
    </div>
  </article>
}

export default ProductCard
