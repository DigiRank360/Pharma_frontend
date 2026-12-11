import { useMemo, useState } from 'react'
import { products } from '@/data/catalogue'
import { filterProducts } from '@/utils/catalogue'

function useStorefront() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [favorites, setFavorites] = useState([])
  const [cart, setCart] = useState([])
  const [notice, setNotice] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [showFavorites, setShowFavorites] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  const filteredProducts = useMemo(
    () => filterProducts(products, { category, query, showFavorites, favorites }),
    [category, query, showFavorites, favorites],
  )

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  }

  function addToCart(product) {
    setCart((current) => [...current, product])
    setNotice(`${product.name} added to your demo cart.`)
  }

  return {
    query, setQuery, category, setCategory, favorites, cart, setCart,
    notice, setNotice, menuOpen, setMenuOpen, showFavorites, setShowFavorites,
    cartOpen, setCartOpen, filteredProducts, toggleFavorite, addToCart,
  }
}

export default useStorefront
