import assert from 'node:assert/strict'
import test from 'node:test'
import { products as featuredProducts } from '../data/catalogue.js'
import { allProducts, productRows } from '../data/products.js'
import { findProductById } from './productLookup.js'

test('resolves every featured and row product to its own details', () => {
  for (const product of [...featuredProducts, ...productRows.flatMap((row) => row.items)]) {
    assert.equal(findProductById(String(product.id)), product)
  }
})

test('product ids are unique and unknown ids do not resolve', () => {
  const ids = [...featuredProducts, ...allProducts].map((product) => String(product.id))
  assert.equal(new Set(ids).size, ids.length)
  assert.equal(findProductById('unknown'), undefined)
})
