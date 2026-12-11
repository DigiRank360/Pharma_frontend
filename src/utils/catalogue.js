export function filterProducts(products, { category, query, showFavorites, favorites }) {
  const search = query.trim().toLowerCase()

  return products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category
    const matchesSearch = `${product.name} ${product.brand} ${product.category} ${product.size}`.toLowerCase().includes(search)
    return matchesCategory && matchesSearch && (!showFavorites || favorites.includes(product.id))
  })
}
