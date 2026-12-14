import { ToastBar, Toaster } from 'react-hot-toast'
import Icon from '@/components/common/Icon'
import { dismissToast } from '@/utils/toast'

const toastOptions = {
  className: 'app-toast',
  duration: 3000,
  removeDelay: 400,
  success: {
    duration: 3000,
    className: 'app-toast app-toast--success',
    iconTheme: { primary: '#15803d', secondary: '#fff' },
  },
  error: {
    duration: 4500,
    className: 'app-toast app-toast--error',
    iconTheme: { primary: '#b91c1c', secondary: '#fff' },
  },
  loading: {
    duration: Infinity,
    iconTheme: { primary: '#1d4ed8', secondary: '#dbeafe' },
  },
}

export default function Toast() {
  return (
    <Toaster position="top-right" containerClassName="app-toaster" toastOptions={toastOptions}>
      {(notification) => (
        <ToastBar toast={notification} position="top-right">
          {({ icon, message }) => (
            <>
              <span className="app-toast-icon" aria-hidden="true">{icon}</span>
              {message}
              <button
                className="app-toast-close"
                type="button"
                aria-label="Dismiss notification"
                onClick={() => dismissToast(notification.id)}
              >
                <Icon name="close" size={18} />
              </button>
            </>
          )}
        </ToastBar>
      )}
    </Toaster>
  )
}
