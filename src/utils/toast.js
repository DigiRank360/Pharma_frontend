import toast from 'react-hot-toast'

const fallback = 'Something went wrong. Please try again.'
const networkMessage = 'Unable to connect. Check your connection and try again.'
const serverMessage = 'The service is temporarily unavailable. Please try again later.'

// Map known errors to public copy. Raw server and exception text can contain private data.
const publicErrors = new Map([
  ['coupon unavailable','This coupon is unavailable.'],
  ['minimum order amount not met','Your subtotal is below the coupon minimum.'],
  ['product already reviewed','You have already reviewed this product.'],
  ['user already exists','This email is already registered.'],
  ['total changed. refresh cart and review','The total changed. Refresh your cart and review the price.'],
  ['product unavailable for cod','Check stock and cash on delivery availability.'],
  ['choose at least one item','Choose at least one item.'],
  ['return window expired (7 days from delivery)','The return window has closed.'],
  ['return request already exists for this order','A return already exists for this order.'],
  ['this email is already subscribed to our newsletter','This email is already subscribed.'],
  ['invalid credentials', 'Invalid email or password.'],
  ['invalid email or password', 'Invalid email or password.'],
  ['invalid email', 'Enter a valid email address.'],
  ['email already exists', 'An account already exists for this email.'],
  ['passwords do not match', 'Passwords do not match.'],
  ['invalid address', 'Enter a valid delivery address.'],
  ['payment failed', 'Payment failed. Please try again.'],
  ['product not found', 'This product is no longer available.'],
  ['out of stock', 'This product is out of stock.'],
  ['network error', networkMessage],
  ['failed to fetch', networkMessage],
  ['internal server error', serverMessage],
  ['service unavailable', serverMessage],
])

export function getErrorMessage(error) {
  const status = error?.response?.status ?? error?.status
  if (status >= 500) return serverMessage
  if (status === 429) return 'Too many requests. Please wait and try again.'
  if (['ERR_NETWORK', 'ECONNABORTED', 'ETIMEDOUT'].includes(error?.code)) return networkMessage

  const data = error?.response?.data
  for (const message of [data?.message, data?.error, error?.message, error]) {
    if (typeof message !== 'string') continue
    const safeMessage = publicErrors.get(message.trim().toLowerCase().replace(/[.!]+$/, ''))
    if (safeMessage) return safeMessage
  }

  return fallback
}

const toastId = (type, message) => type + ':' + message

export function showSuccess(message) {
  return toast.success(message, { id: toastId('success', message) })
}

export function showError(error) {
  const message = getErrorMessage(error)
  return toast.error(message, {
    id: toastId('error', message),
    ariaProps: { role: 'alert', 'aria-live': 'assertive' },
  })
}

export function showWarning(message) {
  return toast(message, {
    id: toastId('warning', message),
    className: 'app-toast app-toast--warning',
    icon: '!',
    duration: 4000,
  })
}

export function showInfo(message) {
  return toast(message, {
    id: toastId('info', message),
    className: 'app-toast app-toast--info',
    icon: 'ℹ',
  })
}

export function showLoading(message = 'Please wait…') {
  return toast.loading(message, { id: toastId('loading', message) })
}

export function dismissToast(id) {
  toast.dismiss(id)
}

const pendingMessages = new Map()
const trackedPromises = new WeakMap()

export function showPromise(promise, { loading = 'Please wait…', success = 'Operation completed.', error } = {}) {
  if (trackedPromises.has(promise)) return trackedPromises.get(promise)

  const id = showLoading(loading)
  pendingMessages.set(id, (pendingMessages.get(id) ?? 0) + 1)

  function finish() {
    trackedPromises.delete(promise)
    const remaining = pendingMessages.get(id) - 1

    if (remaining) {
      pendingMessages.set(id, remaining)
    } else {
      pendingMessages.delete(id)
      dismissToast(id)
    }
  }

  const result = Promise.resolve(promise).then(
    (value) => {
      finish()
      showSuccess(success)
      return value
    },
    (reason) => {
      finish()
      showError(error ?? reason)
      throw reason
    },
  )
  trackedPromises.set(promise, result)
  return result
}

export function showInvalidField(event) {
  const field = event.target
  // A single submit can fire an invalid event for every incomplete field.
  if (field !== event.currentTarget.querySelector(':invalid')) return

  if (field.validity.valueMissing) {
    showWarning('Complete all required fields.')
  } else if (field.validity.typeMismatch && field.type === 'email') {
    showWarning('Enter a valid email address.')
  } else {
    showWarning(field.validationMessage)
  }
}
