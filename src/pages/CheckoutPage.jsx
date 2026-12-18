import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Icon from '@/components/common/Icon'
import ProductArt from '@/components/products/ProductArt'
import { formatCheckoutPrice } from '@/utils/checkout'
import { api, useAction } from '../api/client'
import Offers from '../components/Offers'
import { Addresses } from './Account'

const stages = [
  { id: 'cart', label: 'Your cart' },
  { id: 'address', label: 'Delivery details' },
  { id: 'payment', label: 'Payment' },
]

function CheckoutProductImage({ item, className }) {
  const [failedImage, setFailedImage] = useState(null)

  return (
    <div className={className}>
      {item.image && failedImage !== item.image ? (
        <img src={item.image} alt="" onError={() => setFailedImage(item.image)} />
      ) : (
        <ProductArt kind={item.kind} />
      )}
    </div>
  )
}

function OrderSummary({ store, discount, due }) {
  const { subtotal, tax, shipping, itemCount } = store.totals
  return (
    <aside className="order-summary">
      <h2>
        Order summary{' '}
        <span>
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </span>
      </h2>
      <div className="summary-items">
        {store.cart.map((item, index) => (
          <div className="summary-item" key={`${item.id}-${index}`}>
            <CheckoutProductImage item={item} className="summary-art" />
            <div className="summary-item-copy">
              <strong>{item.name}</strong>
              <small>
                {item.size} × {item.quantity}
              </small>
              <span>{formatCheckoutPrice(item.lineTotal)}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="summary-row">
        <span>Item subtotal</span>
        <strong>{subtotal === null ? 'Price unavailable' : formatCheckoutPrice(subtotal)}</strong>
      </div>
      <div className="summary-row">
        <span>Delivery</span>
        <strong>{formatCheckoutPrice(shipping)}</strong>
      </div>
      <div className="summary-row">
        Tax <strong>{formatCheckoutPrice(tax)}</strong>
      </div>
      <div className="summary-row">
        Coupon <strong>−{formatCheckoutPrice(discount)}</strong>
      </div>
      <div className="summary-row summary-total">
        Total <strong>{formatCheckoutPrice(due)}</strong>
      </div>
      <p>INR · Cash on delivery in India only. Nigeria delivery and online payments are unavailable.</p>
    </aside>
  )
}

function CheckoutPage({ stage, store, address, setAddress, coupon, setCoupon }) {
  const navigate = useNavigate()
  const [busy, run] = useAction()
  const activeStage = stages.findIndex((s) => s.id === stage)
  if (store.cartStatus) return <main className="container section">{store.cartStatus}</main>
  const hasItems = store.cart.length > 0
  const applied = coupon?.subtotal === store.totals.subtotal ? coupon : null
  const discount = applied?.discount || 0,
    due = store.totals.total - discount
  function place() {
    run(async () => {
      const order = await api.post('/orders', {
        cartId: store.totals._id,
        orderItems: store.cart.map((i) => ({ product: i.id, qty: i.quantity })),
        shippingAddress: { ...address, address: address.street, postalCode: address.pincode },
        paymentMethod: 'COD',
        totalPrice: due,
        coupon: applied?.offer.code,
      })
      setCoupon(null)
      setAddress(null)
      navigate('/checkout/thank-you/' + order._id, { replace: true })
      await store.refreshCart()
    })
  }
  return (
    <main className="checkout-page">
      <div className="container">
        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/catalogue">Shop</Link>
          <span>/</span>
          <strong>Checkout</strong>
        </div>
        <div className="checkout-heading">
          <div className="checkout-hero-copy">
            <div className="eyebrow">
              <span /> YOU'RE IN GOOD HANDS
            </div>
            <h1>Your checkout journey.</h1>
            <p>Review your items, delivery details and cash on delivery option.</p>
            <Link className="text-link" to="/catalogue">
              Continue shopping <Icon name="arrow" size={16} />
            </Link>
          </div>
          <div className="checkout-hero-image" aria-hidden="true" />
        </div>
        <ol className="checkout-steps" aria-label="Checkout progress">
          {stages.map((item, index) => (
            <li
              key={item.id}
              className={`checkout-step ${index === activeStage ? 'current' : ''} ${index < activeStage ? 'completed' : ''}`}
              aria-current={index === activeStage ? 'step' : undefined}
            >
              <span className="checkout-step-icon">
                {index < activeStage ? <Icon name="check" size={17} /> : `0${index + 1}`}
              </span>
              <strong>{item.label}</strong>
            </li>
          ))}
        </ol>
        {!hasItems ? (
          <div className="checkout-empty">
            <span>
              <Icon name="bag" size={30} />
            </span>
            <h2>Your cart is feeling a little empty.</h2>
            <p>Explore our catalogue and add an item to begin checkout.</p>
            <Link className="button button-lime" to="/catalogue">
              Explore products <Icon name="arrow" size={17} />
            </Link>
          </div>
        ) : (
          <div className="checkout-layout">
            <div className="checkout-main">
              {stage === 'cart' && (
                <section className="checkout-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="form-eyebrow">STEP 01</span>
                      <h2>Your shopping cart</h2>
                      <p>Review your items before continuing.</p>
                    </div>
                    <span>
                      {store.cart.length} {store.cart.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  <div className="checkout-cart-items">
                    {store.cart.map((item, index) => (
                      <div className="checkout-cart-item" key={`${item.id}-${index}`}>
                        <CheckoutProductImage item={item} className="checkout-item-art" />
                        <div className="checkout-item-copy">
                          <span>{item.brand}</span>
                          <Link to={`/products/${item.id}`}>{item.name}</Link>
                          <small>{item.size}</small>
                          <div className="tools">
                            <button
                              disabled={store.busy || item.quantity <= 1}
                              onClick={() => store.quantity(item, item.quantity - 1)}
                            >
                              −
                            </button>{' '}
                            {item.quantity}{' '}
                            <button
                              disabled={store.busy || item.quantity >= item.stock}
                              onClick={() => store.quantity(item, item.quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name} from cart`}
                            onClick={() => store.removeFromCart(index)}
                          >
                            Remove
                          </button>
                        </div>
                        <strong>{formatCheckoutPrice(item.lineTotal)}</strong>
                      </div>
                    ))}
                  </div>
                  <button disabled={store.busy} onClick={store.clearCart}>
                    Clear cart
                  </button>
                  <Link className="button button-lime checkout-next" to="/checkout/address">
                    Continue to delivery <Icon name="arrow" size={17} />
                  </Link>
                </section>
              )}
              {stage === 'address' && (
                <Addresses
                  select={(a) => {
                    setAddress(a)
                    navigate('/checkout/payment')
                  }}
                />
              )}
              {stage === 'payment' && (
                <section className="checkout-panel rap">
                  <h2>Cash on delivery</h2>
                  {address && (
                    <p>
                      {[
                        address.name,
                        address.street,
                        address.city,
                        address.state,
                        address.pincode,
                        address.country,
                      ].join(', ')}
                    </p>
                  )}
                  {address && address.country.trim().toLowerCase() !== 'india' && (
                    <p role="alert">Delivery is unavailable for this country.</p>
                  )}
                  <Link to="/checkout/address">Choose delivery address</Link>
                  <button
                    className="button button-lime cod-submit"
                    disabled={busy || store.busy || address?.country.trim().toLowerCase() !== 'india'}
                    onClick={place}
                  >
                    Place order · {formatCheckoutPrice(due)}
                  </button>
                  <Link to="/orders">Check existing orders before retrying</Link>
                </section>
              )}
              <Offers subtotal={store.totals.subtotal} apply={setCoupon} />
              {applied && <button onClick={() => setCoupon(null)}>Remove {applied.offer.code}</button>}
            </div>
            <OrderSummary {...{ store, discount, due }} />
          </div>
        )}
      </div>
    </main>
  )
}
export default CheckoutPage
