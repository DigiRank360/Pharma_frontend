import { useState } from 'react';
import Icon from '../common/Icon';
import { showInfo, showInvalidField } from '@/utils/toast';
import { FaApple } from 'react-icons/fa';
import { FcGoogle } from 'react-icons/fc';

export default function LoginModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [isSignup, setIsSignup] = useState(false);

  if (!isOpen) return null;

  function handleSubmit(event) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
    showInfo(isSignup ? 'Account registration is unavailable in this preview.' : 'Sign-in is unavailable in this preview.');
  }

  return (
    <>
      <div className="login-modal-backdrop" onClick={onClose} />
      <div className="login-modal">
        <button className="login-modal-close" onClick={onClose} aria-label="Close login modal">
          <Icon name="close" size={24} />
        </button>

        <div className="login-modal-header">
          <h1>{isSignup ? 'Create Account' : 'Sign In'}</h1>
          <p>{isSignup ? 'Start your journey to better everyday care.' : 'Sign in to continue your healthcare journey.'}</p>
        </div>

        {submitted && (
          <div className="login-modal-message" role="status">
            <Icon name="shield" size={18} />
            <span><strong>Frontend preview only.</strong> Please use sample details, not real credentials. Nothing is submitted.</span>
          </div>
        )}

        <form className="login-modal-form" onSubmit={handleSubmit} onInvalid={showInvalidField}>
          {isSignup && (
            <label>
              Full name
              <input name="name" autoComplete="off" placeholder="Enter a sample name" required />
            </label>
          )}
          <label>
            Email address
            <input name="email" type="email" autoComplete="off" placeholder="you@example.com" required />
          </label>
          <label>
            Password
            <input name="password" type="password" autoComplete={isSignup ? 'new-password' : 'off'} placeholder="Enter a sample password" required minLength={8} />
          </label>
          {isSignup && <p className="login-modal-note">Use at least 8 characters. Do not enter a real password.</p>}
          
          {!isSignup && (
            <div className="login-modal-forgot">
              <a href="#forgot">Forgot your password?</a>
            </div>
          )}

          <button className="login-modal-submit" type="submit">
            <span>{isSignup ? 'Create account' : 'Sign In'}</span>
            <Icon name="arrow" size={16} />
          </button>
        </form>

        <div className="login-modal-divider">or continue with</div>

        <div className="login-modal-socials">
          <button type="button" className="login-modal-social-btn" aria-label="Continue with Google">
            <FcGoogle size={20} aria-hidden="true" />
            <span>Google</span>
          </button>
          <button type="button" className="login-modal-social-btn" aria-label="Continue with Apple">
            <FaApple size={20} aria-hidden="true" />
            <span>Apple</span>
          </button>
        </div>

        <div className="login-modal-footer">
          <span>{isSignup ? 'Already have an account?' : 'New to Royal African Pharma?'}</span>
          <button type="button" onClick={() => setIsSignup(!isSignup)} className="login-modal-toggle">
            {isSignup ? 'Sign In' : 'Create account'}
          </button>
        </div>
      </div>
    </>
  );
}
