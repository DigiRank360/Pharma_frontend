import { useEffect, useMemo, useState } from 'react'
import { catalogue, mapProduct } from '../api/catalogue'
import { api, useResource, useAction, read } from '../api/client'
import { filterProducts } from '@/utils/catalogue'
import { showSuccess, showWarning } from '@/utils/toast'

let merging
function merge() {
  return (merging ??= api.post('/cart/merge', {}).finally(() => {
    merging = null
  }))
}
function useStorefront() {
  const [user, setUser] = useState(undefined)
  useEffect(() => {
    const end = () => setUser(null)
    window.addEventListener('session-ended', end)
    return () => window.removeEventListener('session-ended', end)
  }, [])
  useEffect(() => {
    let live = true
    read('/users/profile').then(
      (data) => live && setUser(data),
      () => live && setUser(null),
    )
    return () => {
      live = false
    }
  }, [])
  async function login(data, signup) {
    if (signup) await api.post('/users', data)
    await api.post('/users/login', data)
    setUser(await api.get('/users/profile'))
  }
  const [{ products, categories, status }, setData] = useState({
    products: [],
    categories: [],
    status: 'Loading products…',
  })
  useEffect(() => {
    let live = true
    catalogue().then(
      (data) => live && setData(data),
      (e) => live && setData({ products: [], categories: [], status: e.message }),
    )
    return () => {
      live = false
    }
  }, [])
  const trending = useResource('/products/trending')
  const rows = [
    {
      id: 'trending',
      title: 'Trending products',
      items: (trending.data || []).filter((p) => p.isActive !== false).map((p) => mapProduct(p, categories)),
    },
  ].filter((r) => r.items.length)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [basket, setBasket] = useState({})
  const [saved, setSaved] = useState({})
  const owner = user === undefined ? null : user?._id || 'guest'
  const ready = basket.owner === owner
  const totals = ready ? basket.data : null
  const cart = (totals?.items || []).map((i) => ({
    ...mapProduct(i.product, categories),
    itemId: i._id,
    quantity: i.quantity,
    lineTotal: i.lineTotal,
  }))
  const favorites = useMemo(() => (saved.owner === owner ? saved.ids : []), [owner, saved])
  const [busy, run] = useAction()
  useEffect(() => {
    if (!owner) return
    let live = true
    const signed = owner !== 'guest'
    const request = signed ? merge() : read('/cart')
    request.then(
      (data) => live && setBasket({ owner, data }),
      (e) => live && setBasket({ owner, error: e.message }),
    )
    if (signed)
      read('/wishlist').then(
        (data) => live && setSaved({ owner, ids: data.products.map((p) => p._id) }),
        (e) => live && showWarning(e.message),
      )

    return () => {
      live = false
    }
  }, [owner])
  const [menuOpen, setMenuOpen] = useState(false)
  const [showFavorites, setShowFavorites] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  const filteredProducts = useMemo(
    () => filterProducts(products, { category, query, showFavorites, favorites }),
    [products, category, query, showFavorites, favorites],
  )

  function toggleFavorite(productId) {
    if (!user) return showWarning('Sign in to save products.')
    run(async () => {
      const data = await api.post('/wishlist/toggle', { productId })
      setSaved({ owner, ids: data.products.map((p) => p._id) })
      showSuccess('Wishlist updated')
    })
  }
  function change(method, path = '', data) {
    if (!totals) return showWarning('Cart unavailable. Refresh to retry.')
    return run(async () => {
      const result = await api.request({ method, url: '/cart' + path, data })
      setBasket({ owner, data: result })
      showSuccess('Cart updated')
    })
  }
  function addToCart(product) {
    if (!product.stock) return showWarning('Out of stock')
    return change('post', '', { productId: product.id, quantity: 1 })
  }
  const removeFromCart = (index) => change('delete', '/' + cart[index].itemId)
  const quantity = (item, value) => change('put', '/' + item.itemId, { quantity: value })
  return {
    user,
    setUser,
    login,
    products,
    categories,
    rows,
    status,
    query,
    setQuery,
    category,
    setCategory,
    favorites,
    cart,
    removeFromCart,
    clearCart: () => change('delete', '/clear'),
    quantity,
    totals,
    busy,
    cartStatus: ready ? basket.error : 'Loading cart…',
    refreshCart: async () => setBasket({ owner, data: await api.get('/cart') }),
    menuOpen,
    setMenuOpen,
    showFavorites,
    setShowFavorites,
    cartOpen,
    setCartOpen,
    filteredProducts,
    toggleFavorite,
    addToCart,
  }
}

export default useStorefront
