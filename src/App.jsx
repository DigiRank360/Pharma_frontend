import { lazy, Suspense, useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'

import Account, { Private } from './pages/Account'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CartDrawer from '@/components/cart/CartDrawer'
import Icon from '@/components/common/Icon'
import Toast from '@/components/common/Toast'

import useStorefront from '@/hooks/useStorefront'

import HomePage from '@/pages/HomePage'
import CategoriesPage from '@/pages/CategoriesPage'
import { servicePages } from '@/data/servicePages'

import './App.css'
import './storefront.css'
import './readability.css'
import './home.css'

const History = lazy(() => import('./pages/History'))
const Contact = lazy(() => import('./pages/Contact'))
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage'))
const CataloguePage = lazy(() => import('@/pages/CataloguePage'))
const ProductPage = lazy(() => import('@/pages/ProductPage'))
const TradePage = lazy(() => import('@/pages/TradePage'))
const ResourcesPage = lazy(() => import('@/pages/ResourcesPage'))
const PrescriptionPage = lazy(() => import('@/pages/PrescriptionPage'))
const ServicePage = lazy(() => import('@/pages/ServicePage'))
const AuthPage = lazy(() => import('@/pages/AuthPage'))

function App() {
  const store = useStorefront()
  const [address, setAddress] = useState(null)
  const [coupon, setCoupon] = useState(null)
  const [owner, setOwner] = useState(store.user?._id)
  if (owner !== store.user?._id) {
    setOwner(store.user?._id)
    setCoupon(null)
    setAddress(null)
  }
  const navigate = useNavigate()
  const location = useLocation()

  // Scroll to top
  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView())
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.hash])

  return (
    <div id="top">
      <Toast />

      <Header
        user={store.user}
        query={store.query}
        onQueryChange={store.setQuery}
        favoritesCount={store.favorites.length}
        cartCount={store.totals?.itemCount || 0}
        menuOpen={store.menuOpen}
        onMenuChange={store.setMenuOpen}
        onWishlist={() => {
          store.setQuery('')
          navigate(store.user ? '/catalogue?wishlist=1' : '/login')
        }}
        onOpenCart={() => store.setCartOpen(true)}
        onSearch={() => navigate('/catalogue')}
        onBrowse={() => store.setQuery('')}
      />

      <Suspense fallback={<main className="container section">Loading…</main>}>
        <Routes>
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/account"
            element={
              <Private store={store}>
                <Account store={store} />
              </Private>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <main className="container section">
                <h1>Password recovery</h1>
                <p>Phone verification and password resets are currently unavailable.</p>
                <a href="/login">Back to sign in</a>
              </main>
            }
          />

          <Route path="/" element={<HomePage store={store} />} />

          <Route path="/login" element={<AuthPage store={store} mode="login" />} />

          <Route path="/signup" element={<AuthPage store={store} mode="signup" />} />

          <Route
            path="/categories"
            element={
              <CategoriesPage
                status={store.status}
                categories={store.categories}
                onBrowse={() => store.setQuery('')}
              />
            }
          />

          <Route
            path="/catalogue"
            element={
              new URLSearchParams(location.search).get('wishlist') === '1' ? (
                <Private store={store}>
                  <CataloguePage store={store} />
                </Private>
              ) : (
                <CataloguePage store={store} />
              )
            }
          />

          <Route path="/products/:id" element={<ProductPage store={store} />} />

          <Route path="/resources" element={<ResourcesPage />} />

          <Route
            path="/services/trade"
            element={<Navigate replace to={'/import-export' + location.search + location.hash} />}
          />
          {servicePages.map((page) => (
            <Route
              key={page.path}
              path={page.path}
              element={
                page.path === '/import-export' ? (
                  <TradePage />
                ) : (
                  <ServicePage key={page.path} page={page} store={store} onBrowse={() => store.setQuery('')} />
                )
              }
            />
          ))}

          <Route path="/services/wholesale" element={<ServicePage key="wholesale" kind="wholesale" />} />

          <Route path="/services/regulatory" element={<ServicePage key="regulatory" kind="regulatory" />} />

          <Route path="/prescriptions" element={<PrescriptionPage />} />

          {['cart', 'address', 'payment'].map((stage) => {
            const page = <CheckoutPage {...{ stage, store, address, setAddress, coupon, setCoupon }} />
            return (
              <Route
                key={stage}
                path={stage === 'cart' ? '/checkout' : '/checkout/' + stage}
                element={stage === 'cart' ? page : <Private store={store}>{page}</Private>}
              />
            )
          })}
          {[
            '/orders',
            '/orders/:id',
            '/checkout/thank-you/:id',
            '/orders/:id/tracking',
            '/returns',
            '/returns/:id',
          ].map((path) => (
            <Route
              key={path}
              path={path}
              element={
                <Private store={store}>
                  <History key={path} path={path} />
                </Private>
              }
            />
          ))}
          <Route
            path="*"
            element={
              <main className="container not-found">
                <h1>Page not found</h1>

                <p>We couldn't find the page you're looking for.</p>

                <a className="button button-lime" href="/">
                  Back to home
                  <Icon name="arrow" size={16} />
                </a>
              </main>
            }
          />
        </Routes>
      </Suspense>

      <Footer onBrowse={() => store.setQuery('')} />

      {store.cartOpen && (
        <CartDrawer
          store={store}
          cart={store.cart}
          onClose={() => store.setCartOpen(false)}
          onRemove={store.removeFromCart}
        />
      )}
    </div>
  )
}

export default App
