import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '@/components/common/Icon'
import ProductArt from '@/components/products/ProductArt'
import { checkoutSubtotal, formatCheckoutPrice } from '@/utils/checkout'
import { showInvalidField, showSuccess, showWarning } from '@/utils/toast'

const stages = [
  { id: 'cart', label: 'Your cart' },
  { id: 'address', label: 'Delivery details' },
  { id: 'payment', label: 'Payment' },
]

function CheckoutProductImage({ item, className }) {
  const [failedImage, setFailedImage] = useState(null)

  return <div className={className}>
    {item.image && failedImage !== item.image
      ? <img src={item.image} alt="" onError={() => setFailedImage(item.image)} />
      : <ProductArt kind={item.kind} />}
  </div>
}

function OrderSummary({ cart }) {
  const subtotal = checkoutSubtotal(cart)
  return <aside className="order-summary"><h2>Order summary <span>{cart.length} {cart.length === 1 ? 'item' : 'items'}</span></h2><div className="summary-items">{cart.map((item, index) => <div className="summary-item" key={`${item.id}-${index}`}><CheckoutProductImage item={item} className="summary-art" /><div className="summary-item-copy"><strong>{item.name}</strong><small>{item.size}</small><span>{formatCheckoutPrice(item.price)}</span></div></div>)}</div><div className="summary-row"><span>Item subtotal</span><strong>{subtotal === null ? 'Price unavailable' : formatCheckoutPrice(subtotal)}</strong></div><div className="summary-row"><span>Delivery</span><strong>To be confirmed</strong></div><div className="summary-row summary-total"><span>Final total</span><strong>To be confirmed</strong></div><div className="summary-note"><Icon name="shield" size={18} /><span>Prices are illustrative. Delivery and the final total are not confirmed. No order or payment will be processed.</span></div></aside>
}

function CheckoutPage({ stage, store, address, setAddress }) {
  const navigate = useNavigate()
  const [paymentMethod, setPaymentMethod] = useState('paystack')
  const activeStage = stages.findIndex((item) => item.id === stage)

  const hasItems = store.cart.length > 0
  const previousStage = useRef(null)

  useEffect(() => {
    if (previousStage.current === stage) return
    previousStage.current = stage

    if (!hasItems) {
      showWarning('Add an item to your cart to continue checkout.')
    } else if (stage === 'payment' && !address) {
      showWarning('Complete your delivery address before continuing to payment.')
    }
  }, [stage, hasItems, address])

  function submitAddress(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if ([...data.values()].some((value) => !value.trim())) {
      showWarning('Complete all required delivery fields.')
      return
    }

    setAddress(Object.fromEntries(data.entries()))
    showSuccess(address ? 'Sample delivery address updated.' : 'Sample delivery address saved.')
    navigate('/checkout/payment')
  }

  return <main className="checkout-page"><div className="container">
    <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/catalogue">Shop</Link><span>/</span><strong>Checkout preview</strong></div>
    <div className="checkout-heading"><div className="checkout-hero-copy"><div className="eyebrow"><span /> YOU'RE IN GOOD HANDS</div><h1>Your checkout journey.</h1><p>A simple preview of the steps from your cart to payment.</p><Link className="text-link" to="/catalogue">Continue shopping <Icon name="arrow" size={16} /></Link></div><div className="checkout-hero-image" aria-hidden="true" /></div>
    <ol className="checkout-steps" aria-label="Checkout progress">{stages.map((item, index) => <li key={item.id} className={`checkout-step ${index === activeStage ? 'current' : ''} ${index < activeStage ? 'completed' : ''}`} aria-current={index === activeStage ? 'step' : undefined}><span className="checkout-step-icon">{index < activeStage ? <Icon name="check" size={17} /> : `0${index + 1}`}</span><strong>{item.label}</strong></li>)}</ol>
    <div className="demo-banner checkout-demo"><Icon name="shield" size={18} /><span><strong>Demo only.</strong> Products and prices are illustrative. Use sample information; no order or payment will be processed.</span></div>
    {!hasItems ? <div className="checkout-empty"><span><Icon name="bag" size={30} /></span><h2>Your cart is feeling a little empty.</h2><p>Explore our catalogue and add an example item to preview checkout.</p><Link className="button button-lime" to="/catalogue">Explore products <Icon name="arrow" size={17} /></Link></div> :
      <div className="checkout-layout"><div className="checkout-main">
        {stage === 'cart' && <section className="checkout-panel"><div className="panel-heading"><div><span className="form-eyebrow">STEP 01</span><h2>Your shopping cart</h2><p>Review your example items before continuing.</p></div><span>{store.cart.length} {store.cart.length === 1 ? 'item' : 'items'}</span></div><div className="checkout-cart-items">{store.cart.map((item, index) => <div className="checkout-cart-item" key={`${item.id}-${index}`}><CheckoutProductImage item={item} className="checkout-item-art" /><div className="checkout-item-copy"><span>{item.brand}</span><Link to={`/products/${item.id}`}>{item.name}</Link><small>{item.size} · Example item</small><button type="button" aria-label={`Remove ${item.name} from cart`} onClick={() => store.removeFromCart(index)}>Remove</button></div><strong>{formatCheckoutPrice(item.price)}</strong></div>)}</div><Link className="button button-lime checkout-next" to="/checkout/address">Continue to delivery <Icon name="arrow" size={17} /></Link></section>}
        {stage === 'address' && <section className="checkout-panel"><div className="panel-heading"><div><span className="form-eyebrow">STEP 02</span><h2>Delivery details</h2><p>Use sample details to preview the next step. Information is held in memory until the page is refreshed.</p></div><Icon name="truck" size={23} /></div><form className="address-form" onSubmit={submitAddress} onInvalid={showInvalidField}><div className="form-grid"><label>First name<input name="firstName" defaultValue={address?.firstName} placeholder="Sample first name" required /></label><label>Last name<input name="lastName" defaultValue={address?.lastName} placeholder="Sample last name" required /></label><label className="field-full">Street address<input name="street" defaultValue={address?.street} placeholder="Sample street address" required /></label><label>City<input name="city" defaultValue={address?.city} placeholder="Sample city" required /></label><label>State<input name="state" defaultValue={address?.state} placeholder="Sample state" required /></label><label className="field-full">Country<input value="Nigeria" readOnly /></label></div><div className="checkout-form-actions"><Link className="back-link" to="/checkout">← Back to cart</Link><button className="button button-lime" type="submit">Continue to payment <Icon name="arrow" size={17} /></button></div></form></section>}
        {stage === 'payment' && <section className="checkout-panel"><div className="panel-heading"><div><span className="form-eyebrow">STEP 03</span><h2>Payment method</h2><p>Choose an option to preview the payment experience.</p></div><Icon name="lock" size={22} /></div>{!address ? <div className="payment-missing"><p>Please complete the sample delivery details first.</p><Link className="button button-lime" to="/checkout/address">Add delivery details <Icon name="arrow" size={17} /></Link></div> : <><div className="delivery-preview"><div><span>DELIVERING TO</span><strong>{address.firstName} {address.lastName}</strong><p>{address.street}, {address.city}, {address.state}, Nigeria</p></div><Link to="/checkout/address">Edit</Link></div><div className="payment-options"><label className={paymentMethod === 'paystack' ? 'payment-option selected' : 'payment-option'}><input type="radio" name="payment" value="paystack" checked={paymentMethod === 'paystack'} onChange={(event) => setPaymentMethod(event.target.value)} /><span><strong>Paystack</strong><small>Card or bank transfer · integration coming soon</small></span><b>PAYSTACK</b></label><label className={paymentMethod === 'flutterwave' ? 'payment-option selected' : 'payment-option'}><input type="radio" name="payment" value="flutterwave" checked={paymentMethod === 'flutterwave'} onChange={(event) => setPaymentMethod(event.target.value)} /><span><strong>Flutterwave</strong><small>Card or bank transfer · integration coming soon</small></span><b>FLUTTERWAVE</b></label></div><p className="payment-disclaimer">Payment providers are shown for design purposes only and are not connected. Do not enter payment details.</p><div className="checkout-form-actions"><Link className="back-link" to="/checkout/address">← Back to delivery</Link><button className="button button-lime" type="button" disabled>Place order unavailable <Icon name="lock" size={16} /></button></div></>}</section>}
      </div><OrderSummary cart={store.cart} /></div>}
  </div></main>
}

export default CheckoutPage
