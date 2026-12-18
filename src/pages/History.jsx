import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { api, useAction, useResource } from '../api/client'
import { formatCheckoutPrice as money } from '../utils/checkout'

function RequestReturn({ order }) {
  const navigate = useNavigate()
  const [busy, run] = useAction()
  function submit(e) {
    e.preventDefault()
    const fields = new FormData(e.currentTarget)
    const returnItems = order.orderItems
      .map((i) => ({ product: i.product, quantity: Number(fields.get(i.product)) }))
      .filter((i) => i.quantity)
    run(async () => {
      if (!returnItems.length) throw new Error('Choose at least one item')
      const result = await api.post('/returns', {
        orderId: order._id,
        returnItems,
        reason: fields.get('reason'),
        returnType: fields.get('type'),
      })
      navigate('/returns/' + result.return._id)
    })
  }
  return (
    <form className="auth-form" onSubmit={submit}>
      <h2>Request a return or exchange</h2>
      <p>Within seven days of delivery. Enter the quantity for each item.</p>
      {order.orderItems.map((i) => (
        <label key={i._id}>
          {i.name}
          <input name={i.product} type="number" min="0" max={i.qty} defaultValue="0" />
        </label>
      ))}
      <select aria-label="Request type" name="type">
        <option>Return</option>
        <option>Exchange</option>
      </select>
      <label>
        Reason (exclude medical details)
        <input required maxLength="500" name="reason" />
      </label>
      <button disabled={busy} className="button button-lime">
        Send request
      </button>
    </form>
  )
}

export default function History({ path }) {
  const { id } = useParams()
  const [params, set] = useSearchParams()
  const page = Math.max(1, parseInt(params.get('page')) || 1)
  const returns = path.startsWith('/returns'),
    tracking = path.endsWith('/tracking')
  const base = returns ? '/returns' : '/orders'
  const endpoint = tracking
    ? '/shipping/track/' + encodeURIComponent(id)
    : base + (id ? '/' + encodeURIComponent(id) : returns ? '/myreturns' : '/myorders?page=' + page)
  const { data, error, loading, reload } = useResource(endpoint)
  const [busy, run] = useAction()
  const list = id ? [data] : returns ? data : data?.orders
  return (
    <main className="container section rap">
      <nav>
        <Link to="/account">My account</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/returns">Returns</Link>
      </nav>
      <h1>
        {tracking
          ? 'Shipment tracking'
          : returns
            ? 'Returns'
            : path.includes('thank-you') && data
              ? 'Order received'
              : 'Orders'}
      </h1>
      {loading ? (
        'Loading…'
      ) : error ? (
        <p>
          {error} <button onClick={reload}>Retry</button>
        </p>
      ) : tracking ? (
        <article>
          <Link to={'/orders/' + id}>Order details</Link>
          <h2>{data.orderStatus}</h2>
          <p>
            {data.courier} {data.trackingNumber || 'Tracking number unavailable'}
          </p>
          <p>
            {data.liveTracking?.currentStatus} {data.liveTracking?.currentLocation}{' '}
            {data.liveTracking?.expectedDelivery}
          </p>
          {data.trackingHistory?.map((t, i) => (
            <p key={i}>
              {t.status} {t.location} {t.description}
            </p>
          ))}
        </article>
      ) : !list?.length ? (
        'Nothing here yet.'
      ) : (
        list.map((x) => (
          <article key={x._id}>
            <Link to={base + '/' + x._id}>
              <strong>
                {x._id} · {x.returnStatus || x.orderStatus}
              </strong>
            </Link>
            <p>
              {new Date(x.createdAt).toLocaleDateString()} ·{' '}
              {returns ? x.returnType : x.paymentMethod + ' · ' + x.paymentStatus} ·{' '}
              {money(returns ? x.refundAmount : x.totalPrice)}
            </p>
            {!id ? (
              <Link className="text-link" to={base + '/' + x._id}>
                View details
              </Link>
            ) : (
              <>
                {(x.returnItems || x.orderItems).map((i) => (
                  <p key={i._id}>
                    {i.name} × {i.qty || i.quantity} · {money(i.price)}
                  </p>
                ))}
                {returns ? (
                  <p>
                    {x.reason} · {x.rejectionReason || x.refundStatus}
                  </p>
                ) : (
                  <>
                    <p>
                      {[x.shippingAddress.address, x.shippingAddress.city, x.shippingAddress.country].join(', ')}
                    </p>
                    <Link className="button button-lime" to={'/orders/' + id + '/tracking'}>
                      Track order
                    </Link>
                    {x.isDelivered && <RequestReturn order={x} />}
                  </>
                )}
                {(returns
                  ? ['Requested', 'Approved', 'PickupScheduled'].includes(x.returnStatus)
                  : x.paymentStatus === 'Pending' && ['Pending', 'Processing'].includes(x.orderStatus)) && (
                  <button
                    disabled={busy}
                    onClick={() =>
                      confirm('Confirm cancellation?') &&
                      run(async () => {
                        await api.put(base + '/' + id + '/cancel', {})
                        reload()
                      })
                    }
                  >
                    Cancel {returns ? 'request' : 'order'}
                  </button>
                )}
              </>
            )}
          </article>
        ))
      )}
      {data?.pages > 1 && (
        <nav>
          <button disabled={page <= 1} onClick={() => set({ page: page - 1 })}>
            Previous
          </button>
          {page} / {data.pages}
          <button disabled={page >= data.pages} onClick={() => set({ page: page + 1 })}>
            Next
          </button>
        </nav>
      )}
    </main>
  )
}
