import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '@/components/common/Icon'
import { categories } from '@/data/catalogue'
import { findProductById } from '@/utils/productLookup'
import { showError } from '@/utils/toast'

const inr = (value) => `₹${Number(value).toLocaleString('en-IN')}`

function Star({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#f5a623" d="m12 2.8 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.7 6.1 20.8l1.2-6.5L2.5 9.7l6.6-.9L12 2.8Z" />
    </svg>
  )
}

function ProductPage({ store }) {
  const { id } = useParams()
  const [failedImage, setFailedImage] = useState(null)
  const product = findProductById(id)

  useEffect(() => {
    if (!product) showError('Product not found')
  }, [id, product])

  if (!product) return <main className="container not-found"><h1>Product not found</h1><p>This product is not in the catalogue.</p><Link className="button button-lime" to="/catalogue">Browse products <Icon name="arrow" size={16} /></Link></main>

  const favorite = store.favorites.includes(product.id)
  const fallbackIcon = categories.find((item) => item.name === product.category)?.icon || 'pill'
  const hasDiscount = product.originalPrice > product.price
  const saved = product.originalPrice - product.price
  const priceNote = product.action === 'quote'
    ? 'Bulk and wholesale pricing available on enquiry.'
    : product.action === 'prescription'
      ? 'A valid prescription is required to purchase.'
      : 'Illustrative price; availability will be confirmed.'

  return <main className="inner-page"><div className="container product-detail-page">
    <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/catalogue">Shop products</Link><span>/</span><strong>{product.name}</strong></div>
    <div className="detail-grid">
      <div className="detail-visual">
        {product.image && (failedImage?.id !== id || failedImage.url !== product.image)
          ? <img className="detail-product-image" src={product.image} alt={product.name} onError={() => setFailedImage({ id, url: product.image })} />
          : <span className="detail-image-fallback"><Icon name={fallbackIcon} size={96} /></span>}
        {product.label && <span className="product-tag">{product.label}</span>}
        {product.discount > 0 && <span className="detail-discount">-{product.discount}%</span>}
      </div>
      <div className="detail-copy">
        <div className="eyebrow"><span /> {product.brand}</div>
        <h1>{product.name}</h1>
        <p className="detail-subtitle">{product.category} <span>·</span> {product.size}</p>
        <div className="detail-badges">
          {product.rating != null && <span><Star /> {Number(product.rating).toFixed(1)} rating{product.reviews != null && ` · ${product.reviews} reviews`}</span>}
          {product.label && <span><Icon name="shield" size={15} /> {product.label}</span>}
        </div>
        <div className="detail-divider" />
        <div className="detail-price">
          <span style={{ display: 'inline-flex', alignItems: 'baseline', flexWrap: 'wrap', gap: 12 }}>
            {inr(product.price)}
            {hasDiscount && <span style={{ fontSize: '0.55em', fontWeight: 500, opacity: 0.5, textDecoration: 'line-through' }}>{inr(product.originalPrice)}</span>}
            {hasDiscount && <span style={{ fontSize: '0.5em', fontWeight: 700, color: '#d40000' }}>{product.discount}% off</span>}
          </span>
          <small>{hasDiscount ? `You save ${inr(saved)}. ` : ''}{priceNote}</small>
        </div>
        <p className="detail-description">{product.name} from our {product.category.toLowerCase()} collection by {product.brand.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}. Please consult a qualified healthcare professional before using any medicine or supplement.</p>
        <div className="detail-pack"><span>PACK SIZE</span><strong>{product.size}</strong></div>
        <div className="detail-actions">{product.action === 'cart' ? <button className="button button-lime" onClick={() => store.addToCart(product)}>Add to cart <Icon name="bag" size={17} /></button> : <Link className="button button-lime" to={product.action === 'quote' ? '/services/wholesale#enquiry' : '/prescriptions'}>{product.action === 'quote' ? 'Request a quote' : 'Prescription information'} <Icon name="arrow" size={17} /></Link>}<button className={`detail-wishlist ${favorite ? 'is-favorite' : ''}`} onClick={() => store.toggleFavorite(product.id)} aria-pressed={favorite} aria-label={`${favorite ? 'Remove from' : 'Add to'} wishlist`}><Icon name="heart" /></button></div>
        <div className="detail-assurance"><Icon name="shield" size={19} /><span><strong>Thoughtful care, every step of the way.</strong><br />For medical advice, please consult a qualified healthcare professional.</span></div>
      </div>
    </div>
    <div className="detail-more"><h2>About this product</h2><p>{product.name} ({product.size}) is part of our {product.category.toLowerCase()} range. Product information and availability are confirmed at the time of order. Please consult a qualified healthcare professional before using any medicine or supplement.</p><p className="detail-demo-note">Product information, images and prices are illustrative and should be confirmed before ordering.</p>{product.specs?.length > 0 && <><h3>Illustrative product details</h3><dl className="detail-specs">{product.specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></>}</div>
  </div></main>
}

export default ProductPage