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

export function createDemoReceipt(cart) {
  const subtotal = checkoutSubtotal(cart)
  if (!cart.length || subtotal === null || cart.some(item => item.action !== 'cart')) return null
  const random = crypto.getRandomValues(new Uint8Array(8))
  const id = 'RAP-' + Array.from(random, byte => byte.toString(16).padStart(2, '0')).join('').toUpperCase()
  return { id, createdAt: new Date().toISOString(), count: cart.length, subtotal }
}

// Only keep the latest demo reference and totals across refreshes.
const key = 'rap.checkout.demo'
export function readReceipt() {
  try {
    const receipt = JSON.parse(sessionStorage.getItem(key))
    if (/^RAP-[0-9A-F]{16}$/.test(receipt?.id) && Number.isFinite(Date.parse(receipt.createdAt))
      && Number.isSafeInteger(receipt.count) && receipt.count > 0 && isValidPrice(receipt.subtotal)) return receipt
  } catch {
    // Storage may be unavailable in private browsing.
  }
  return null
}

export function rememberReceipt({ id, createdAt, count, subtotal }) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ id, createdAt, count, subtotal }))
  } catch {
    // The in-memory receipt still works until refresh.
  }
}
