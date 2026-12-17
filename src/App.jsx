import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CartDrawer from '@/components/cart/CartDrawer'
import Icon from '@/components/common/Icon'
import Toast from '@/components/common/Toast'

import useStorefront from '@/hooks/useStorefront'

import HomePage from '@/pages/HomePage'
import AuthPage from '@/pages/AuthPage'
import CategoriesPage from '@/pages/CategoriesPage'
import CataloguePage from '@/pages/CataloguePage'
import ProductPage from '@/pages/ProductPage'
import OrderPage from '@/pages/OrderPage'
import { readReceipt, rememberReceipt } from '@/utils/checkout'
import CheckoutPage from '@/pages/CheckoutPage'
import ResourcesPage from '@/pages/ResourcesPage'
import { servicePages } from '@/data/servicePages'
import TradePage from '@/pages/TradePage'
import ServicePage from '@/pages/ServicePage'
import PrescriptionPage from '@/pages/PrescriptionPage'

import './App.css'
import './storefront.css'
import './readability.css'
import './home.css'

function App() {
  const store = useStorefront()
  const [address, setAddress] = useState(null)
  const [receipt, setReceipt] = useState(readReceipt)

  function completeDemoOrder(order) {
    rememberReceipt(order)
    setReceipt({ ...order, items: store.cart, address })
    store.clearCart()
    setAddress(null)
    navigate('/checkout/thank-you/' + order.id, { replace: true })
  }

  const navigate = useNavigate()
  const location = useLocation()

  // Scroll to top
  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() =>
        document
          .getElementById(location.hash.slice(1))
          ?.scrollIntoView()
      )
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.hash])

  return (
    <div id="top">

      <Toast />

      <Header
        query={store.query}
        onQueryChange={store.setQuery}
        favoritesCount={store.favorites.length}
        cartCount={store.cart.length}
        menuOpen={store.menuOpen}
        onMenuChange={store.setMenuOpen}
        onWishlist={() => {
          store.setQuery('')
          navigate('/catalogue?wishlist=1')
        }}
        onOpenCart={() => store.setCartOpen(true)}
        onSearch={() => navigate('/catalogue')}
        onBrowse={() => store.setQuery('')}
      />

      <Routes>

        <Route
          path="/"
          element={<HomePage store={store} />}
        />

        <Route
          path="/login"
          element={<AuthPage mode="login" />}
        />

        <Route
          path="/signup"
          element={<AuthPage mode="signup" />}
        />

        <Route
          path="/categories"
          element={
            <CategoriesPage
              onBrowse={() => store.setQuery('')}
            />
          }
        />

        <Route
          path="/catalogue"
          element={<CataloguePage store={store} />}
        />

        <Route
          path="/products/:id"
          element={<ProductPage store={store} />}
        />

        <Route
          path="/resources"
          element={<ResourcesPage />}
        />

        <Route path="/services/trade" element={<Navigate replace to={'/import-export' + location.search + location.hash} />} />
        {servicePages.map(page => (
          <Route key={page.path} path={page.path}
            element={page.path === '/import-export' ? <TradePage /> : <ServicePage key={page.path} page={page} store={store} onBrowse={() => store.setQuery('')} />} />
        ))}

        <Route
          path="/services/wholesale"
          element={
            <ServicePage
              key="wholesale"
              kind="wholesale"
            />
          }
        />

        <Route
          path="/services/regulatory"
          element={
            <ServicePage
              key="regulatory"
              kind="regulatory"
            />
          }
        />

        <Route
          path="/prescriptions"
          element={<PrescriptionPage />}
        />

        <Route
          path="/checkout"
          element={
            <CheckoutPage
              stage="cart"
              receipt={receipt}
              store={store}
              address={address}
            />
          }
        />

        <Route
          path="/checkout/address"
          element={
            <CheckoutPage
              stage="address"
              store={store}
              address={address}
              setAddress={setAddress}
            />
          }
        />

        <Route
          path="/checkout/payment"
          element={
            <CheckoutPage
              stage="payment"
              onComplete={completeDemoOrder}
              store={store}
              address={address}
            />
          }
        />

        <Route path="/checkout/thank-you/:orderId" element={<OrderPage receipt={receipt} />} />
        <Route path="/orders/:orderId/tracking" element={<OrderPage receipt={receipt} tracking />} />

        <Route
          path="*"
          element={
            <main className="container not-found">
              <h1>Page not found</h1>

              <p>
                We couldn't find the page you're looking for.
              </p>

              <a
                className="button button-lime"
                href="/"
              >
                Back to home
                <Icon name="arrow" size={16} />
              </a>
            </main>
          }
        />

      </Routes>

      <Footer onBrowse={() => store.setQuery('')} />

      {store.cartOpen && (
        <CartDrawer
          cart={store.cart}
          onClose={() => store.setCartOpen(false)}
          onRemove={store.removeFromCart}
        />
      )}

    </div>
  )
}

export default App