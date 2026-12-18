import { read, asset } from './client'
export function mapProduct(p, categories = []) {
  const category = p.categoryName || categories.find((c) => c._id === p.categoryId)?.name || 'Other'
  const originalPrice = Math.max(p.price, p.mrp || 0)
  return {
    ...p,
    id: p._id,
    image: asset(p.images?.[0]),
    category,
    brand: p.brand || '',
    size: p.availableSizes?.join(', ') || p.sku,
    originalPrice,
    discount: originalPrice ? Math.round((100 * (originalPrice - p.price)) / originalPrice) : 0,
    rating: p.verifiedRating,
    reviews: p.verifiedCount,
    action: 'cart',
    label: p.stock > 0 ? '' : 'Out of stock',
    specs: p.additionalSections?.map((x) => [x.title, x.content]),
  }
}
export async function catalogue() {
  const categories = (await read('/categories'))
    .filter((c) => c.isActive !== false)
    .map((c) => ({ ...c, icon: 'pill', color: 'green', detail: c.description }))
  const products = []
  for (let page = 1; ; page++) {
    const data = await read('/products?active=true&limit=100&page=' + page)
    products.push(...data.products.map((p) => mapProduct(p, categories)))
    if (page >= data.pages || !data.products.length) break
  }
  return { categories, products }
}
