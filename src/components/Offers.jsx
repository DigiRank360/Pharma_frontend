import { api, useResource, useAction } from '../api/client'
export default function Offers({ subtotal, apply }) {
  const offers = useResource('/offers')
  const [busy, run] = useAction()
  function submit(e) {
    e.preventDefault()
    const code = e.currentTarget.elements.code.value
    apply(null)
    run(async () => {
      const result = await api.post('/offers/validate', { code, orderAmount: subtotal })
      apply({ ...result, subtotal })
    })
  }
  return (
    <section className="rap">
      <h2>Offers</h2>
      {offers.loading
        ? 'Loading offers…'
        : offers.error ||
          (!offers.data.length
            ? 'No current offers'
            : offers.data.map((o) => (
                <p key={o._id}>
                  {o.title} · <strong>{o.code}</strong>
                </p>
              )))}
      {apply ? (
        <form className="auth-form" onSubmit={submit}>
          <label>
            Coupon code
            <input name="code" required maxLength="64" />
          </label>
          <button className="button button-lime" disabled={busy}>
            Apply coupon
          </button>
        </form>
      ) : null}
    </section>
  )
}
