import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '@/components/common/Icon'
import { showInfo, showInvalidField } from '@/utils/toast'

function AuthPage({ mode }) {
  const isSignup = mode === 'signup'
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    event.currentTarget.reset()
    setSubmitted(true)
    showInfo(isSignup ? 'Account registration is unavailable in this preview.' : 'Sign-in is unavailable in this preview.')
  }

  return <main className="auth-page">
    <div className="container auth-layout">
      <div className="auth-intro">
        <div className="eyebrow light-eyebrow"><span /> A LITTLE MORE CARE, EVERY DAY</div>
        <h1>Your health journey,<br /><em>made simpler.</em></h1>
        <p>Discover a more thoughtful way to find the healthcare essentials you need, for yourself and your community.</p>
        <div className="auth-benefits"><div><Icon name="shield" /><span><strong>Care you can count on</strong><small>Thoughtfully selected healthcare essentials</small></span></div><div><Icon name="heart" /><span><strong>All your favourites in one place</strong><small>Explore care for every stage of life</small></span></div><div><Icon name="support" /><span><strong>Support when you need it</strong><small>A partner for your healthcare journey</small></span></div></div>
        <div className="auth-intro-bottom">HEALTHIER AFRICA, BRIGHTER TOMORROW <span>✦</span></div>
      </div>
      <div className="auth-form-wrap">
        <div className="form-eyebrow">WELCOME TO ROYAL AFRICAN PHARMA</div>
        <h2>{isSignup ? 'Create your account.' : 'Welcome back.'}</h2>
        <p>{isSignup ? 'Start your journey to better everyday care.' : 'Sign in to continue your healthcare journey.'}</p>
        <div className="demo-banner"><Icon name="shield" size={18} /><span><strong>Frontend preview only.</strong> Please use sample details, not real credentials. Nothing is submitted.</span></div>
        {submitted && <div className="form-message" role="status">Account {isSignup ? 'registration' : 'sign-in'} is not connected yet. No information was submitted.</div>}
        <form className="auth-form" onSubmit={handleSubmit} onInvalid={showInvalidField}>
          {isSignup && <label>Full name<input name="name" autoComplete="off" placeholder="Enter a sample name" required /></label>}
          <label>Email address<input name="email" type="email" autoComplete="off" placeholder="you@example.com" required /></label>
          <label>Password<input name="password" type="password" autoComplete={isSignup ? 'new-password' : 'off'} placeholder="Enter a sample password" required minLength={8} /></label>
          {isSignup && <p className="field-note">Use at least 8 characters. Do not enter a real password.</p>}
          <button className="button button-lime form-submit" type="submit">{isSignup ? 'Create account' : 'Sign in'} <Icon name="arrow" size={17} /></button>
        </form>
        <div className="auth-switch">{isSignup ? 'Already have an account?' : 'New to Royal African Pharma?'} <Link to={isSignup ? '/login' : '/signup'} onClick={() => setSubmitted(false)}>{isSignup ? 'Sign in' : 'Create an account'} <Icon name="arrow" size={14} /></Link></div>
        <div className="auth-footnote"><Icon name="lock" size={15} /> Your wellbeing is at the heart of everything we do.</div>
      </div>
    </div>
  </main>
}

export default AuthPage
