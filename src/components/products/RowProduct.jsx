//src/components/products/RowProduct.jsx
import { useCallback, useEffect, useRef, useState } from 'react'
import { productRows } from '../../data/products'
import ProductCard from './ProductCard'
import { Link } from 'react-router-dom'

const GAP = 12 // .shop-static ke gap (12px) se match

function ProductRow({ row, favorites, onToggleFavorite, onAddToCart }) {
  const scroller = useRef(null)
  const [edge, setEdge] = useState({ overflow: false, atStart: true, atEnd: true })

  // Kitna scroll hua / kuch chhupa hai ya nahi, ye check karo
  const update = useCallback(() => {
    const el = scroller.current
    if (!el) return
    const next = {
      overflow: el.scrollWidth > el.clientWidth + 1,
      atStart: el.scrollLeft <= 2,
      atEnd: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2,
    }
    setEdge((prev) =>
      prev.overflow === next.overflow && prev.atStart === next.atStart && prev.atEnd === next.atEnd ? prev : next
    )
  }, [])

  useEffect(() => {
    const el = scroller.current
    if (!el) return undefined
    update()
    el.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => {
      el.removeEventListener('scroll', update)
      observer.disconnect()
    }
  }, [update, row.items.length])

  function scrollByPage(direction) {
    const el = scroller.current
    if (!el) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: direction * (el.clientWidth + GAP), behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <section className="section products-section shop-row" aria-label={row.title}>
      <div className="container">
       <div className="section-heading product-heading">
  <div>
    <h2>{row.title}</h2>
    <p>{row.subtitle}</p>
  </div>

  <div className="row-actions">

    <Link
      to={`/catalogue?row=${encodeURIComponent(row.id)}`}
      className="show-more-link"
    >
      Show More →
    </Link>

    {edge.overflow && (
      <div className="shop-controls">
        <button
          type="button"
          aria-label={`Previous ${row.title} products`}
          disabled={edge.atStart}
          onClick={() => scrollByPage(-1)}
        >
          ←
        </button>

        <button
          type="button"
          aria-label={`Next ${row.title} products`}
          disabled={edge.atEnd}
          onClick={() => scrollByPage(1)}
        >
          →
        </button>
      </div>
    )}

  </div>
</div>

        <div className="shop-static" ref={scroller} tabIndex={0}>
          {row.items.map((product) => (
            <ProductCard
              key={product.id}
              compact
              product={product}
              isFavorite={favorites instanceof Set ? favorites.has(product.id) : favorites.includes(product.id)}
              onToggleFavorite={onToggleFavorite}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default function RowProduct({ rows = productRows, favorites = [], onToggleFavorite, onAddToCart }) {
  return rows.map((row) => (
    <ProductRow
      key={row.id}
      row={row}
      favorites={favorites}
      onToggleFavorite={onToggleFavorite}
      onAddToCart={onAddToCart}
    />
  ))
}