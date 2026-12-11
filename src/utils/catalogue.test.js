import assert from 'node:assert/strict'
import test from 'node:test'
import { filterProducts } from './catalogue.js'

const products = [
  { id: 1, name: 'Daily Vitamins', brand: 'Wellness', category: 'Supplements', size: '60 capsules' },
  { id: 2, name: 'Monitor', brand: 'Medical', category: 'Equipment', size: '1 monitor' },
]

test('filters category and case-insensitive search together', () => {
  const result = filterProducts(products, { category: 'Supplements', query: '  WELLNESS ', showFavorites: false, favorites: [] })
  assert.deepEqual(result, [products[0]])
})

test('shows only favorites when the wishlist filter is active', () => {
  const result = filterProducts(products, { category: 'All', query: '', showFavorites: true, favorites: [2] })
  assert.deepEqual(result, [products[1]])
  assert.deepEqual(filterProducts(products, { category: 'All', query: '', showFavorites: true, favorites: [] }), [])
})

test('returns no matches for a different category or search', () => {
  assert.deepEqual(filterProducts(products, { category: 'Equipment', query: 'vitamins', showFavorites: false, favorites: [] }), [])
})
