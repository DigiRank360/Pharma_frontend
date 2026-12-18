import { Link, useParams } from 'react-router-dom'
import Icon from '@/components/common/Icon'
import { formatCheckoutPrice } from '@/utils/checkout'
import './OrderPage.css'

const stages = ['Demo order placed', 'Processing', 'Dispatched', 'Out for delivery', 'Delivered']

export default function OrderPage({ receipt, tracking = false }) {
  const { orderId } = useParams()
  if (!receipt || receipt.id !== orderId) return <main className="order-result">
    <h1>Order unavailable</h1>
    <p>Only the latest demo order in this browser tab can be viewed.</p>
    <Link to="/checkout">Return to checkout</Link>
  </main>

  const { id, createdAt, count, subtotal, address, items } = receipt
  const date = new Date(createdAt).toLocaleString('en-NG', { dateStyle: 'medium', timeStyle: 'short' })
  return <main className="order-result">
    <div className="order-banner">
      <span><Icon name={tracking ? 'truck' : 'check'} size={32} /></span>
      <h1>{tracking ? 'Order tracking' : 'Thank you for your order!'}</h1>
      <p>{tracking ? 'Demo status only. Live courier tracking is unavailable.' : 'Your demo order was placed successfully. No payment or delivery will take place.'}</p>
      {!tracking && <Link className="order-primary" to={'/orders/' + id + '/tracking'}>Track order <Icon name="arrow" size={18} /></Link>}
    </div>
    <div className={`order-details${tracking ? ' is-tracking' : ''}`}>
      {tracking && <section>
        <h2>Delivery progress</h2>
        <ol>{stages.map((stage, index) => <li key={stage} aria-current={index === 0 ? 'step' : undefined}>
          <strong>{stage}</strong><small>{index === 0 ? date : 'Pending'}</small>
        </li>)}</ol>
      </section>}
      <section>
        <h2>Order details</h2>
        <dl>
          <div><dt>Order ID</dt><dd>{id}</dd></div>
          <div><dt>Placed on</dt><dd>{date}</dd></div>
          <div><dt>Payment</dt><dd>Cash on Delivery</dd></div>
          <div><dt>Payment status</dt><dd>Unpaid · Demo</dd></div>
          <div><dt>Item subtotal ({count})</dt><dd>{formatCheckoutPrice(subtotal)}</dd></div>
          <div><dt>Delivery fee</dt><dd>Unconfirmed</dd></div>
        </dl>
        {address && <><h3>Delivery address</h3><p>{address.firstName} {address.lastName}<br />{address.street}, {address.city}, {address.state}, Nigeria</p></>}
        {items ? <><h3>Items</h3>{items.map((item, index) => <div className="order-line" key={index}>
          <Link to={'/products/' + item.id}>{item.name}</Link><strong>{formatCheckoutPrice(item.price)}</strong>
        </div>)}</> : <p>Item names and address are cleared on refresh for privacy.</p>}
      </section>
    </div>
    <Link to="/catalogue">Continue shopping <Icon name="arrow" size={16} /></Link>
  </main>
}
