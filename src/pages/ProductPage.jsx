import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductTag from '@/components/products/ProductTag'
import Icon from '@/components/common/Icon'
import { categories } from '@/data/catalogue'
import { api, useAction, useResource } from '../api/client'
import { mapProduct } from '../api/catalogue'
import RowProduct from '../components/products/RowProduct'
const inr = (value) => `₹${Number(value).toLocaleString('en-IN')}`

function Star({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#f5a623"
        d="m12 2.8 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.7 6.1 20.8l1.2-6.5L2.5 9.7l6.6-.9L12 2.8Z"
      />
    </svg>
  )
}

function ProductPage({ store }) {
  const { id } = useParams()
  const [failedImage, setFailedImage] = useState(null)
  const path = '/products/' + encodeURIComponent(id)
  const info = useResource(path),
    reviews = useResource(path + '/reviews'),
    related = useResource(path + '/related')
  const [busy, run] = useAction()
  if (info.loading) return <main className="container section">Loading product…</main>
  const item = info.data?.isActive !== false && info.data && mapProduct(info.data, store.categories)
  if (!item)
    return (
      <main className="container not-found">
        <h1>Product not found</h1>
        <p>{info.error}</p>
        <Link className="button button-lime" to="/catalogue">
          Browse products <Icon name="arrow" size={16} />
        </Link>
      </main>
    )

  const product = reviews.data?.length ? {
    ...item,
    rating: reviews.data.reduce((sum, r) => sum + r.rating, 0) / reviews.data.length,
    reviews: reviews.data.length,
  } : item
  const favorite = store.favorites.includes(product.id)
  const fallbackIcon = categories.find((item) => item.name === product.category)?.icon || 'pill'
  const hasDiscount = product.originalPrice > product.price
  const saved = product.originalPrice - product.price
  const priceNote =
    product.action === 'quote'
      ? 'Bulk and wholesale pricing available on enquiry.'
      : product.action === 'prescription'
        ? 'A valid prescription is required to purchase.'
        : product.stock > 0
          ? product.stock + ' in stock'
          : 'Out of stock'

  return (
    <main className="inner-page">
      <div className="container product-detail-page">
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/catalogue">Shop products</Link>
          <span>/</span>
          <strong>{product.name}</strong>
        </div>
        <div className="detail-grid">
          <div className="detail-visual">
            {product.image && (failedImage?.id !== id || failedImage.url !== product.image) ? (
              <img
                className="detail-product-image"
                src={product.image}
                alt={product.name}
                onError={() => setFailedImage({ id, url: product.image })}
              />
            ) : (
              <span className="detail-image-fallback">
                <Icon name={fallbackIcon} size={96} />
              </span>
            )}
            <ProductTag text={product.label} />
            {product.discount > 0 && <span className="detail-discount">-{product.discount}%</span>}
          </div>
          <div className="detail-copy">
            <div className="eyebrow">
              <span /> {product.brand}
            </div>
            <h1>{product.name}</h1>
            <p className="detail-subtitle">
              {product.category} <span>·</span> {product.size}
            </p>
            <div className="detail-badges">
              {product.rating != null && (
                <span>
                  <Star /> {Number(product.rating).toFixed(1)} rating
                  {product.reviews != null && ` · ${product.reviews} reviews`}
                </span>
              )}
              {product.label && (
                <span>
                  <Icon name="shield" size={15} /> {product.label}
                </span>
              )}
            </div>
            <div className="detail-divider" />
            <div className="detail-price">
              <span style={{ display: 'inline-flex', alignItems: 'baseline', flexWrap: 'wrap', gap: 12 }}>
                {inr(product.price)}
                {hasDiscount && (
                  <span
                    style={{ fontSize: '0.55em', fontWeight: 500, opacity: 0.5, textDecoration: 'line-through' }}
                  >
                    {inr(product.originalPrice)}
                  </span>
                )}
                {hasDiscount && <span className="discount-text">{product.discount}% off</span>}
              </span>
              <small>
                {hasDiscount ? `You save ${inr(saved)}. ` : ''}
                {priceNote}
              </small>
            </div>
            <p className="detail-description">{product.description}</p>
            <div className="detail-pack">
              <span>PACK SIZE</span>
              <strong>{product.size}</strong>
            </div>
            <div className="detail-actions">
              {product.action === 'cart' ? (
                <button
                  className="button button-lime"
                  disabled={!product.stock}
                  onClick={() => store.addToCart(product)}
                >
                  Add to cart <Icon name="bag" size={17} />
                </button>
              ) : (
                <Link
                  className="button button-lime"
                  to={product.action === 'quote' ? '/services/wholesale#enquiry' : '/prescriptions'}
                >
                  {product.action === 'quote' ? 'Request a quote' : 'Prescription information'}{' '}
                  <Icon name="arrow" size={17} />
                </Link>
              )}
              <button
                className={`detail-wishlist ${favorite ? 'is-favorite' : ''}`}
                onClick={() => store.toggleFavorite(product.id)}
                aria-pressed={favorite}
                aria-label={`${favorite ? 'Remove from' : 'Add to'} wishlist`}
              >
                <Icon name="heart" />
              </button>
            </div>
            <div className="detail-assurance">
              <Icon name="shield" size={19} />
              <span>
                <strong>Thoughtful care, every step of the way.</strong>
                <br />
                For medical advice, please consult a qualified healthcare professional.
              </span>
            </div>
          </div>
        </div>
        <div className="detail-more">
          <h2>About this product</h2>
          <p>
            {product.name} ({product.size}) is part of our {product.category.toLowerCase()} range. Product
            information and availability are confirmed at the time of order. Please consult a qualified healthcare
            professional before using any medicine or supplement.
          </p>
          {product.specs?.length > 0 && (
            <>
              <h3>Product details</h3>
              <dl className="detail-specs">
                {product.specs.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </>
          )}
        </div>
      </div>
      <section className="detail-more">
        <h2>Reviews</h2>
        {reviews.loading
          ? 'Loading…'
          : reviews.error ||
            (!reviews.data?.length
              ? 'No reviews yet'
              : reviews.data.map((r) => (
                  <p key={r._id}>
                    {r.rating}/5 · {r.comment}
                  </p>
                )))}
        {store.user ? (
          <form
            className="auth-form"
            onSubmit={(e) => {
              e.preventDefault()
              const form = e.currentTarget
              run(async () => {
                const data = Object.fromEntries(new FormData(form))
                await api.post(path + '/reviews', { ...data, rating: Number(data.rating) })
                form.reset()
                reviews.reload()
              })
            }}
          >
            <label>
              Rating (1–5)
              <input type="number" name="rating" min="1" max="5" required />
            </label>
            <label>
              Review
              <input name="comment" required maxLength="1000" />
            </label>
            <button disabled={busy} className="button button-lime">
              Post review
            </button>
          </form>
        ) : (
          <Link to="/login">Sign in to review</Link>
        )}
      </section>
      {related.data?.length > 0 && (
        <RowProduct
          rows={[
            {
              id: 'related',
              title: 'Related products',
              items: related.data.filter((p) => p.isActive !== false).map((p) => mapProduct(p, store.categories)),
            },
          ]}
          favorites={store.favorites}
          onToggleFavorite={store.toggleFavorite}
          onAddToCart={store.addToCart}
        />
      )}
    </main>
  )
}

export default ProductPage
