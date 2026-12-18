import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { api, useAction, useResource } from '../api/client'
import { showSuccess } from '../utils/toast'
import './account.css'

export function Private({ store, children }) {
  const location = useLocation()
  if (store.user === undefined) return <main className="container section">Checking session…</main>
  return store.user ? (
    children
  ) : (
    <Navigate replace to="/login" state={{ from: location.pathname + location.search }} />
  )
}
export function Addresses({ select }) {
  const list = useResource('/users/addresses')
  const [edit, set] = useState({})
  const [busy, run] = useAction()
  function submit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    data.isDefault = !!data.isDefault
    run(async () => {
      if (edit._id) await api.put('/users/address/' + edit._id, data)
      else await api.post('/users/address', data)
      set({})
      list.reload()
      showSuccess('Address saved')
    })
  }
  return (
    <section className="checkout-panel rap">
      <h2>Saved addresses</h2>
      {list.loading
        ? 'Loading…'
        : list.error ||
          (!list.data.length
            ? 'No saved addresses'
            : list.data.map((a) => (
                <article key={a._id}>
                  <strong>
                    {a.name} {a.isDefault && '· Default'}
                  </strong>
                  <p>{[a.street, a.city, a.state, a.pincode, a.country, a.phone].join(', ')}</p>
                  {select && (
                    <button className="button button-lime" onClick={() => select(a)}>
                      Deliver here
                    </button>
                  )}
                  <button className="text-link" onClick={() => set(a)}>
                    Edit
                  </button>
                  <button
                    disabled={busy}
                    className="text-link"
                    onClick={() =>
                      confirm('Delete this address?') &&
                      run(async () => {
                        await api.delete('/users/address/' + a._id)
                        set({})
                        list.reload()
                      })
                    }
                  >
                    Delete
                  </button>
                </article>
              )))}
      {list.data && (
        <form key={edit._id || list.revision} className="auth-form" onSubmit={submit}>
          <h3>{edit._id ? 'Edit' : 'Add'} address</h3>
          {['name', 'phone', 'street', 'city', 'state', 'pincode', 'country'].map((k) => (
            <label key={k}>
              {k === 'pincode' ? 'Postal code' : k}
              <input
                required
                name={k}
                defaultValue={edit[k] || (k === 'country' ? 'Nigeria' : '')}
                maxLength="120"
                pattern={k === 'phone' ? '[+0-9 ]{7,18}' : undefined}
              />
            </label>
          ))}
          <label>
            Type
            <select name="type" defaultValue={edit.type}>
              {['Home', 'Work', 'Other'].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            <input type="checkbox" name="isDefault" defaultChecked={edit.isDefault} /> Default address
          </label>
          <button disabled={busy} className="button button-lime">
            Save address
          </button>
          {edit._id && (
            <button type="button" onClick={() => set({})}>
              Cancel
            </button>
          )}
        </form>
      )}
    </section>
  )
}
export default function Account({ store }) {
  const [busy, run] = useAction()
  function update(e) {
    e.preventDefault()
    const form = e.currentTarget,
      data = Object.fromEntries(new FormData(form))
    run(async () => {
      await api.put('/users/profile', data)
      store.setUser(await api.get('/users/profile'))
      form.elements.password.value = ''
      showSuccess('Profile saved')
    })
  }
  return (
    <main className="container section rap">
      <h1>My account</h1>
      <nav>
        <Link to="/orders">Orders</Link>
        <Link to="/returns">Returns</Link>
        <Link to="/catalogue?wishlist=1">Wishlist</Link>
        <button
          disabled={busy}
          onClick={() =>
            run(async () => {
              await api.post('/users/logout')
              store.setUser(null)
            })
          }
        >
          Sign out
        </button>
      </nav>
      <div className="checkout-layout">
        <form className="auth-form checkout-panel" onSubmit={update}>
          <h2>Profile</h2>
          {['name', 'email', 'phone', 'password'].map((k) => (
            <label key={k}>
              {k === 'password' ? 'New password (optional)' : k}
              <input
                type={k === 'phone' ? 'tel' : k === 'name' ? 'text' : k}
                name={k}
                required={['name', 'email'].includes(k)}
                minLength={k === 'password' ? 8 : 1}
                defaultValue={store.user[k] || ''}
              />
            </label>
          ))}
          <button disabled={busy} className="button button-lime">
            Save profile
          </button>
        </form>
        <Addresses />
      </div>
    </main>
  )
}
