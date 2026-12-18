import { useState } from 'react'
import Icon from '../common/Icon'
import { Link } from 'react-router-dom'
import { categories } from '../../data/catalogue'

const inr = (value) => `₹${Number(value).toLocaleString('en-IN')}`

const s = {
  drawer: { display: 'flex', flexDirection: 'column' },
  count: { fontSize: 13, fontWeight: 600, color: 'var(--text-muted)', marginLeft: 8 },
  list: { flex: 1, minHeight: 140, overflowY: 'auto', margin: '8px 0 0', padding: 0 },
  row: { display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-start', gap: 14, padding: '16px 0' },
  thumb: { width: 'clamp(48px, 15vw, 76px)', aspectRatio: '1', flexShrink: 0, borderRadius: 10, overflow: 'hidden', background: '#eef2e6', display: 'grid', placeItems: 'center', color: '#0b4a3a' },
  img: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
  info: { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 },
  brand: { fontSize: 10.5, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 700 },
  name: { fontSize: 14.5, fontWeight: 700, color: '#0b4a3a', lineHeight: 1.3 },
  size: { fontSize: 12.5, color: 'var(--text-muted)' },
  priceRow: { display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  price: { fontSize: 15, fontWeight: 700, color: '#0b4a3a' },
  original: { fontSize: 12, color: 'var(--text-muted)', textDecoration: 'line-through' },
  off: { fontSize: 12, fontWeight: 700, color: '#d40000' },
  remove: { alignSelf: 'flex-start', padding: 4, border: 0, background: 'none', color: '#a45a55', fontSize: 12.5, fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 3, cursor: 'pointer' },
  summary: { borderTop: '1px solid #e7eee7', paddingTop: 16, marginTop: 8 },
  line: { display: 'flex', justifyContent: 'space-between', fontSize: 14, color: '#4d6455', margin: '0 0 8px' },
  saving: { display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600, color: '#2f7d57', margin: '0 0 8px' },
  total: { display: 'flex', justifyContent: 'space-between', fontSize: 17, fontWeight: 800, color: '#0b4a3a', margin: '12px 0 4px', paddingTop: 12, borderTop: '1px dashed #d5e2d3' },
  note: { fontSize: 12.5, color: 'var(--text-muted)', margin: '0 0 14px' },
  checkout: { width: '100%' },
  continue: { display: 'block', marginTop: 12, textAlign: 'center', fontSize: 13.5, fontWeight: 700, color: '#286b36', background: 'none', border: 0, width: '100%', cursor: 'pointer' },
}

function CartItem({ item, onRemove }) {
  const [imageFailed, setImageFailed] = useState(false)
  const fallbackIcon = categories.find((entry) => entry.name === item.category)?.icon || 'pill'
  const hasDiscount = item.originalPrice > item.price

  return (
    <li style={s.row}>
      <Link to={`/products/${item.id}`} style={s.thumb} aria-label={`View ${item.name}`}>
        {item.image && !imageFailed
          ? <img src={item.image} alt={item.name} style={s.img} onError={() => setImageFailed(true)} />
          : <Icon name={fallbackIcon} size={30} />}
      </Link>

      <div style={s.info}>
        <span style={s.brand}>{item.brand}</span>
        <strong style={s.name}>{item.name}</strong>
        <small style={s.size}>{item.size} × {item.quantity}</small>
        <div style={s.priceRow}>
          <span style={s.price}>{inr(item.price)}</span>
          {hasDiscount && <span style={s.original}>{inr(item.originalPrice)}</span>}
          {item.discount > 0 && <span style={s.off}>{item.discount}% off</span>}
        </div>
      </div>

      <button type="button" style={s.remove} onClick={onRemove} aria-label={`Remove ${item.name} from cart`}>Remove</button>
    </li>
  )
}

function CartDrawer({ store,cart, onClose, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.lineTotal, 0)
  const mrp = cart.reduce((sum, item) => sum + (item.originalPrice ?? item.price)*item.quantity, 0)
  const savings = mrp - total

  return <div className="drawer-backdrop" onClick={onClose}>
    <aside className="cart-drawer" style={s.drawer} role="dialog" aria-modal="true" aria-labelledby="cart-title" onClick={(event) => event.stopPropagation()}>
      <div className="drawer-heading">
        <h2 id="cart-title">
          Your cart
          {cart.length > 0 && <span style={s.count}>({cart.length} {cart.length === 1 ? 'item' : 'items'})</span>}
        </h2>
        <button onClick={onClose} aria-label="Close cart"><Icon name="close" /></button>
      </div>

      {store.cartStatus|| (cart.length ? <>
        <ul style={s.list}>
          {cart.map((item, index) => (
            <CartItem key={`${item.id}-${index}`} item={item} onRemove={() => onRemove(index)} />
          ))}
        </ul>

        <div style={s.summary}>
          <p style={s.line}><span>Total MRP</span><span>{inr(mrp)}</span></p>
          {savings > 0 && <p style={s.saving}><span>Discount</span><span>- {inr(savings)}</span></p>}
          <p style={s.line}>Tax {inr(store.totals.tax)}</p><p style={s.total}><span>Total</span><span>{inr(store.totals.total)}</span></p>
          <p style={s.note}>Final amount is confirmed at checkout.</p>
          <Link className="button button-lime drawer-checkout" style={s.checkout} to="/checkout" onClick={onClose}>
            Proceed to checkout <Icon name="arrow" size={17} />
          </Link>
          <button type="button" style={s.continue} onClick={onClose}>Continue shopping</button>
        </div>
      </> : <div className="drawer-empty">
        <Icon name="bag" size={32} />
        <p>Your cart is empty.</p>
        <Link className="button button-lime" to="/catalogue" onClick={onClose}>Explore products <Icon name="arrow" size={17} /></Link>
      </div>)}
    </aside>
  </div>
}

export default CartDrawer