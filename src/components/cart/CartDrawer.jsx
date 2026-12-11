import Icon from '../common/Icon'
import { Link } from 'react-router-dom'

function CartDrawer({ cart, onClose, onRemove }) {
  return <div className="drawer-backdrop" onClick={onClose}><aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" onClick={(event) => event.stopPropagation()}><div className="drawer-heading"><h2 id="cart-title">Your demo cart</h2><button onClick={onClose} aria-label="Close cart"><Icon name="close" /></button></div><p>These are illustrative items and cannot be purchased.</p>{cart.length ? <><ul>{cart.map((item, index) => <li key={`${item.id}-${index}`}><div><strong>{item.name}</strong><small>{item.size}</small></div><button onClick={() => onRemove(index)}>Remove</button></li>)}</ul><p>Checkout is a preview and is not connected.</p><Link className="button button-lime drawer-checkout" to="/checkout" onClick={onClose}>View checkout <Icon name="arrow" size={17} /></Link></> : <div className="drawer-empty"><Icon name="bag" size={32} /><p>Your cart is empty.</p><Link className="button button-lime" to="/catalogue" onClick={onClose}>Explore products <Icon name="arrow" size={17} /></Link></div>}</aside></div>
}

export default CartDrawer
