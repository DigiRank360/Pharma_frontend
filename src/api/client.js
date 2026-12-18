import axios from 'axios'
import { useEffect, useState } from 'react'
import { showError } from '../utils/toast'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  withCredentials: true,
  timeout: 15000,
})
api.interceptors.response.use(
  (r) => r.data,
  (e) => {
    const status = e.response?.status
    if (status === 401 && e.config.url != '/users/login') window.dispatchEvent(new Event('session-ended'))
    const message = status >= 500 ? 'Service unavailable. Please try again later.' : e.response?.data?.message
    return Promise.reject(
      Object.assign(
        new Error(
          message ||
            (status === 429 ? 'Too many requests. Try again later.' : 'Unable to complete request. Please retry.'),
        ),
        { status },
      ),
    )
  },
)
const pending = new Map()
export function read(path) {
  if (!pending.has(path))
    pending.set(
      path,
      api.get(path).finally(() => pending.delete(path)),
    )
  return pending.get(path)
}
export function useResource(path) {
  const [state, set] = useState({})
  const [revision, refresh] = useState(0)
  useEffect(() => {
    if (!path) return
    let active = true
    read(path).then(
      (data) => active && set({ path, data, revision }),
      (e) => active && set({ path, error: e.message, revision }),
    )
    return () => {
      active = false
    }
  }, [path, revision])
  return {
    ...(path === state.path && revision === state.revision ? state : { loading: !!path }),
    reload: () => refresh((n) => n + 1),
  }
}
export function useAction() {
  const [busy, set] = useState(false)
  return [
    busy,
    async (task) => {
      if (busy) return
      set(true)
      try {
        await task()
      } catch (e) {
        showError(e)
      } finally {
        set(false)
      }
    },
  ]
}
export function asset(path) {
  if (!path) return ''
  let url
  try {
    url = new URL(path, new URL(api.defaults.baseURL, location.origin))
  } catch {
    return ''
  }
  return ['http:', 'https:'].includes(url.protocol) ? url.href : ''
}
