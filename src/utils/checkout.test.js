import assert from 'node:assert/strict'
import test from 'node:test'
import { checkoutSubtotal, formatCheckoutPrice } from './checkout.js'

test('formats item prices and totals every cart entry', () => {
  assert.equal(formatCheckoutPrice(1250), '₹1,250')
  assert.equal(formatCheckoutPrice(0), '₹0')
  assert.equal(checkoutSubtotal([{ price: 1250 }, { price: 300 }, { price: 300 }]), 1850)
})

test('reports unavailable prices instead of calculating an incorrect subtotal', () => {
  for (const price of [undefined, null, NaN, -1]) {
    assert.equal(formatCheckoutPrice(price), 'Price unavailable')
    assert.equal(checkoutSubtotal([{ price: 100 }, { price }]), null)
  }
})
