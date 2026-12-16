function isValidPrice(price) {
  return typeof price === 'number' && Number.isFinite(price) && price >= 0
}

export function formatCheckoutPrice(price) {
  return isValidPrice(price) ? `₹${price.toLocaleString('en-IN')}` : 'Price unavailable'
}

export function checkoutSubtotal(cart) {
  if (!cart.every((item) => isValidPrice(item.price))) return null
  return cart.reduce((total, item) => total + item.price, 0)
}
