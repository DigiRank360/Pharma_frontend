import { useMemo, useState } from 'react'
import { products } from '@/data/catalogue'
import { filterProducts } from '@/utils/catalogue'
import { showSuccess, showWarning } from '@/utils/toast'

function useStorefront() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [favorites, setFavorites] = useState([])
  const [cart, setCart] = useState([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [showFavorites, setShowFavorites] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  const filteredProducts = useMemo(
    () => filterProducts(products, { category, query, showFavorites, favorites }),
    [category, query, showFavorites, favorites],
  )

  function toggleFavorite(id) {
    const isFavorite = favorites.includes(id)
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
    showSuccess(isFavorite ? 'Product removed from your wishlist.' : 'Product added to your wishlist.')
  }

  function addToCart(product) {
    if (product?.action !== 'cart') {
      showWarning('This product cannot be added to the cart.')
      return
    }

    setCart((current) => [...current, product])
    showSuccess(`${product.name} added to your demo cart.`)
  }

  function removeFromCart(index) {
    const product = cart[index]
    if (!product) return

    setCart((current) => current.filter((_, itemIndex) => itemIndex !== index))
    showSuccess(cart.length === 1 ? 'Product removed. Your cart is now empty.' : `${product.name} removed from your cart.`)
  }

  return {
    query, setQuery, category, setCategory, favorites, cart, removeFromCart, clearCart: () => setCart([]),
    menuOpen, setMenuOpen, showFavorites, setShowFavorites,
    cartOpen, setCartOpen, filteredProducts, toggleFavorite, addToCart,
  }
}

export default useStorefront
