//src/components/products/ProductCard.jsx
import { useCallback, useLayoutEffect, useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../common/Icon'
import { categories } from '../../data/catalogue'

const inr = (value) => `₹${Number(value).toLocaleString('en-IN')}`

// compact = true  -> homepage product rows (sabse chhota card)
// compact = false -> homepage grid / catalogue (normal, par pehle se chhota card)
// isClone = true  -> infinite scroll ki duplicate copy (keyboard/screen reader se chhupi)
function ProductCard({ product, isFavorite = false, onToggleFavorite, onAddToCart, compact = false, isClone = false }) {
  const [imageFailed, setImageFailed] = useState(false)

  const fallbackIcon = categories.find((item) => item.name === product.category)?.icon || 'pill'
  const productUrl = `/products/${product.id}`
  const showImage = product.image && !imageFailed
  const hasDiscount = product.discount > 0
  const hasOldPrice = product.originalPrice > product.price
  const tagText = compact && hasDiscount ? `${product.discount}% OFF` : product.label
  const tab = isClone ? -1 : undefined

  const action = product.action === 'cart' ? (
    <button type="button" className="product-action" tabIndex={tab} onClick={() => onAddToCart?.(product)}>
      Add to cart <Icon name="plus" size={compact ? 14 : 15} />
    </button>
  ) : (
    <Link className="product-action" tabIndex={tab} to={product.action === 'quote' ? '/services/wholesale#enquiry' : '/prescriptions'}>
      {product.action === 'quote' ? 'Get quote' : 'Prescription'} <Icon name="arrow" size={compact ? 14 : 15} />
    </Link>
  )

  return <article className={`product-card ${compact ? 'compact-product' : ''}`} aria-hidden={isClone || undefined}>
    <Link to={productUrl} className="product-card-overlay" tabIndex={-1} aria-hidden="true" />
    <div className="product-image">
      <Link to={productUrl} tabIndex={tab} className="product-image-link" aria-label={`View ${product.name}`}>
        {showImage
          ? <img src={product.image} alt={product.name} loading="lazy" onError={() => setImageFailed(true)} />
          : <span className="product-image-fallback"><Icon name={fallbackIcon} size={compact ? 40 : 56} /></span>}
      </Link>
      {tagText && <span className="product-tag">{tagText}</span>}
      <button
        type="button"
        tabIndex={tab}
        className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`}
        aria-label={`${isFavorite ? 'Remove' : 'Add'} ${product.name} ${isFavorite ? 'from' : 'to'} wishlist`}
        aria-pressed={isFavorite}
        onClick={() => onToggleFavorite?.(product.id)}
      >
        <Icon name="heart" size={compact ? 16 : 18} />
      </button>
    </div>

    <div className="product-info">
      <span className="product-brand">{product.brand}</span>
      <h3><Link className="product-name-link" tabIndex={tab} to={productUrl} title={product.name}>{product.name}</Link></h3>

      {compact ? <>
        <p>{product.size}</p>
        <div className="compact-price">
          <strong>{inr(product.price)}</strong>
          {hasOldPrice && <del>{inr(product.originalPrice)}</del>}
          {product.rating != null && <span>★ {Number(product.rating).toFixed(1)}</span>}
        </div>
        <div className="product-bottom">{action}</div>
      </> : <>
        {/* size + rating ek hi line me (height bachane ke liye) */}
        <div className="product-meta">
          <span>{product.size}</span>
          {product.rating != null && (
            <span className="product-rating">★ {Number(product.rating).toFixed(1)}{product.reviews != null && ` (${product.reviews})`}</span>
          )}
        </div>
        <div className="product-bottom">
          <div className="product-type">
            <strong>{inr(product.price)}</strong>{' '}
            {hasOldPrice && <del>{inr(product.originalPrice)}</del>}
            {hasDiscount && <small style={{ marginLeft: 6, color: 'var(--color-primary-800)' }}>{product.discount}% off</small>}
          </div>
          {action}
        </div>
      </>}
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