import { Link, useNavigate, useLocation } from 'react-router-dom'
import Icon from '@/components/common/Icon'
import { showInvalidField } from '@/utils/toast'
import { useAction } from '../api/client'

function AuthPage({ mode, store }) {
  const isSignup = mode === 'signup'
  const navigate = useNavigate(),
    location = useLocation()
  const [busy, run] = useAction()
  function handleSubmit(e) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    run(async () => {
      await store.login(data, isSignup)
      navigate(location.state?.from || '/account', { replace: true })
    })
  }
  return (
    <main className="auth-page">
      <div className="container auth-layout">
        <div className="auth-intro">
          <div className="eyebrow light-eyebrow">
            <span /> A LITTLE MORE CARE, EVERY DAY
          </div>
          <h1>
            Your health journey,
            <br />
            <em>made simpler.</em>
          </h1>
          <p>
            Discover a more thoughtful way to find the healthcare essentials you need, for yourself and your
            community.
          </p>
          <div className="auth-benefits">
            <div>
              <Icon name="shield" />
              <span>
                <strong>Care you can count on</strong>
                <small>Thoughtfully selected healthcare essentials</small>
              </span>
            </div>
            <div>
              <Icon name="heart" />
              <span>
                <strong>All your favourites in one place</strong>
                <small>Explore care for every stage of life</small>
              </span>
            </div>
            <div>
              <Icon name="support" />
              <span>
                <strong>Support when you need it</strong>
                <small>A partner for your healthcare journey</small>
              </span>
            </div>
          </div>
          <div className="auth-intro-bottom">
            HEALTHIER AFRICA, BRIGHTER TOMORROW <span>✦</span>
          </div>
        </div>
        <div className="auth-form-wrap">
          <div className="form-eyebrow">WELCOME TO ROYAL AFRICAN PHARMA</div>
          <h2>{isSignup ? 'Create your account.' : 'Welcome back.'}</h2>
          <p>
            {isSignup
              ? 'Start your journey to better everyday care.'
              : 'Sign in to continue your healthcare journey.'}
          </p>
          <form className="auth-form" onSubmit={handleSubmit} onInvalid={showInvalidField}>
            {isSignup && (
              <label>
                Full name
                <input name="name" autoComplete="off" placeholder="Enter your name" required />
              </label>
            )}
            <label>
              Email address
              <input name="email" type="email" autoComplete="off" placeholder="you@example.com" required />
            </label>
            <label>
              Password
              <input
                name="password"
                type="password"
                autoComplete={isSignup ? 'new-password' : 'off'}
                placeholder="Enter your password"
                required
                minLength={isSignup ? 8 : 1}
              />
            </label>
            {isSignup && <p className="field-note">Use at least 8 characters.</p>}
            <button className="button button-lime form-submit" type="submit" disabled={busy}>
              {isSignup ? 'Create account' : 'Sign in'} <Icon name="arrow" size={17} />
            </button>
          </form>
          <Link to="/forgot-password">Forgot password?</Link>
          <div className="auth-switch">
            {isSignup ? 'Already have an account?' : 'New to Royal African Pharma?'}{' '}
            <Link to={isSignup ? '/login' : '/signup'}>
              {isSignup ? 'Sign in' : 'Create an account'} <Icon name="arrow" size={14} />
            </Link>
          </div>
          <div className="auth-footnote">
            <Icon name="lock" size={15} /> Your wellbeing is at the heart of everything we do.
          </div>
        </div>
      </div>
    </main>
  )
}

export default AuthPage
