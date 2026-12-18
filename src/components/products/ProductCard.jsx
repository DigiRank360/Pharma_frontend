//src/components/products/ProductCard.jsx
import { useCallback, useLayoutEffect, useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FiEye, FiHeart, FiShoppingCart, FiMoreHorizontal, FiX } from 'react-icons/fi'
import './ProductCard.css'
import Icon from '../common/Icon'
import { categories } from '../../data/catalogue'

const inr = (value) => `₹${Number(value).toLocaleString('en-IN')}`

// compact = true  -> homepage product rows (sabse chhota card)
// compact = false -> homepage grid / catalogue (normal, par pehle se chhota card)
// isClone = true  -> infinite scroll ki duplicate copy (keyboard/screen reader se chhupi)
function ProductCard({ product, categoryView = false, onRequestQuote, isFavorite = false, onToggleFavorite, onAddToCart, compact = false, isClone = false }) {
  const [expanded, setExpanded] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)

  const fallbackIcon = categories.find((item) => item.name === product.category)?.icon || 'pill'
  const productUrl = `/products/${product.id}`
  const showImage = product.image && !imageFailed
  const hasDiscount = !categoryView && product.discount > 0
  const hasOldPrice = product.originalPrice > product.price
  const tab = isClone ? -1 : undefined

  const action = product.stock===0?<button className="product-action" disabled>Out of stock</button>: product.action === 'cart' ? (
    <button type="button" className="product-action" tabIndex={tab} onClick={() => onAddToCart?.(product)}>
      Add to cart <FiShoppingCart aria-hidden="true" />
    </button>
  ) : product.action === 'quote' && onRequestQuote ? (
    <button type="button" className="product-action" tabIndex={tab} onClick={onRequestQuote}>
      Request a Quote <Icon name="arrow" size={15} />
    </button>
  ) : (
    <Link className="product-action" tabIndex={tab} to={product.action === 'quote' ? '/services/wholesale#enquiry' : '/prescriptions'}>
      {product.action === 'quote' ? 'Get quote' : 'Prescription'} <Icon name="arrow" size={compact ? 14 : 15} />
    </Link>
  )

  return <article className={`product-card ${compact ? 'compact-product' : ''}`} aria-hidden={isClone || undefined}
    data-expanded={expanded}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false)
    }}
    onKeyDown={event => {
      if (event.key === 'Escape') setExpanded(false)
    }}
  >
    <div className="card-media">
      <Link className="card-photo" to={productUrl} tabIndex={-1} aria-hidden={!categoryView || undefined}>
        {showImage
          ? <img src={product.image} alt={categoryView ? product.name : ''} loading="lazy" onError={() => setImageFailed(true)} />
          : <Icon name={fallbackIcon} size={compact ? 40 : 56} />}
      </Link>
      {hasDiscount && <span className="card-offer">-{product.discount}%</span>}
      <button
        type="button"
        className="card-disclosure"
        tabIndex={tab}
        aria-expanded={expanded}
        aria-label={`${expanded ? 'Hide' : 'Show'} actions for ${product.name}`}
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? <FiX aria-hidden="true" /> : <FiMoreHorizontal aria-hidden="true" />}
      </button>
      <div className="card-tools">
        <button
          type="button"
          tabIndex={tab}
          aria-label={`${isFavorite ? 'Remove' : 'Add'} ${product.name} ${isFavorite ? 'from' : 'to'} wishlist`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite?.(product.id)}
        >
          <FiHeart aria-hidden="true" />
        </button>
        <Link to={productUrl} tabIndex={tab} aria-label={`View ${product.name}`}>
          <FiEye aria-hidden="true" />
        </Link>
      </div>
      {action}
    </div>
    <div className="card-summary">
        <div className="card-caption">
          <span>{product.category || product.brand}</span>
          {!categoryView && product.rating != null && (
            <span aria-label={`Rating ${product.rating} out of 5`}>
              <span aria-hidden="true">★</span> {Number(product.rating).toFixed(1)}
            </span>
          )}
        </div>
        <h3><Link tabIndex={tab} to={productUrl} title={product.name}>{product.name}</Link></h3>
        {categoryView ? (
          <div className="category-pack">
            {product.action === 'prescription' ? 'Prescription required' : product.size}
            {product.category === 'Medical Equipment' && product.specs?.[0] &&
              <span>{product.specs[0].join(' · ')}</span>}
          </div>
        ) : <div className="card-prices">
          <strong>{inr(product.price)}</strong>
          {hasOldPrice && <del>{inr(product.originalPrice)}</del>}
          {hasDiscount && <small className="discount-text">{product.discount}% off</small>}
        </div>}
    </div>
  </article>
}

/* ============================================================
   ProductSlider
   - Hamesha ek hi row me products dikhata hai
   - Products screen me jitne fit hote hain unse zyada hon to
     apne aap right se left infinite slide hota hai
   - Mouse le jao / keyboard focus ho to ruk jata hai
   - "Reduce motion" setting on ho to slide nahi hota (normal scroll)
   Use:
     <ProductSlider products={filtered} favorites={store.favorites}
        onToggleFavorite={store.toggleFavorite} onAddToCart={store.addToCart} />
   ============================================================ */
export function ProductSlider({
  products,
  favorites = [],
  onToggleFavorite,
  onAddToCart,
  compact = false,
  speed = 40, // pixels per second (kam = dheere)
}) {
  const viewport = useRef(null)
  const firstSet = useRef(null)
  const [state, setState] = useState({ sliding: false, duration: 40 })

  const measure = useCallback(() => {
    const view = viewport.current
    const set = firstSet.current
    if (!view || !set) return
    const setWidth = set.offsetWidth
    const sliding = setWidth > view.clientWidth + 1
    const duration = Math.max(12, Math.round(setWidth / speed))
    setState((prev) => (prev.sliding === sliding && prev.duration === duration ? prev : { sliding, duration }))
  }, [speed])

  useLayoutEffect(() => {
    measure()
  }, [measure, products.length, compact])

  useEffect(() => {
    const view = viewport.current
    if (!view) return undefined
    const observer = new ResizeObserver(measure)
    observer.observe(view)
    return () => observer.disconnect()
  }, [measure])

  const isFav = (id) => (favorites instanceof Set ? favorites.has(id) : favorites.includes(id))

  const items = (isClone) =>
    products.map((product) => (
      <div className="slider-item" key={`${isClone ? 'clone' : 'real'}-${product.id}`}>
        <ProductCard
          product={product}
          compact={compact}
          isClone={isClone}
          isFavorite={isFav(product.id)}
          onToggleFavorite={onToggleFavorite}
          onAddToCart={onAddToCart}
        />
      </div>
    ))

  return (
    <div
      className={`product-slider ${compact ? 'is-compact' : ''}`}
      ref={viewport}
      data-sliding={state.sliding}
    >
      <div className="slider-track" style={state.sliding ? { '--slide-duration': `${state.duration}s` } : undefined}>
        <div className="slider-set" ref={firstSet}>{items(false)}</div>
        {state.sliding && <div className="slider-set" aria-hidden="true">{items(true)}</div>}
      </div>
    </div>
  )
}

export default ProductCard