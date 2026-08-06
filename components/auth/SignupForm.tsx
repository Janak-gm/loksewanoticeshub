'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { GoogleSignInButton } from './GoogleSignInButton'

export function SignupForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all fields')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
      })
      if (!res.ok) {
        const data = await res.json()
        setError(data.error || 'Signup failed')
        return
      }
      window.location.href = '/dashboard/notices'
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-card">
      <h2>
        <span className="lang-en">Create Account</span>
        <span className="lang-ne">खाता खोल्नुहोस्</span>
      </h2>
      <p className="sub">
        <span className="lang-en">Join Loksewa Notice Hub</span>
        <span className="lang-ne">लोकसेवा नोटिस हबमा सामेल हुनुहोस्</span>
      </p>
      <GoogleSignInButton />
      <div className="divider">
        <span className="lang-en">or</span>
        <span className="lang-ne">वा</span>
      </div>
      <form onSubmit={handleSubmit} className="auth-fields">
        <div className="input-group">
          <label htmlFor="signup-name">
            <span className="lang-en">Full Name</span>
            <span className="lang-ne">पुरा नाम</span>
          </label>
          <input
            id="signup-name"
            className="input-field"
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="signup-email">
            <span className="lang-en">Email</span>
            <span className="lang-ne">इमेल</span>
          </label>
          <input
            id="signup-email"
            className="input-field"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <label htmlFor="signup-password">
            <span className="lang-en">Password</span>
            <span className="lang-ne">पासवर्ड</span>
          </label>
          <div className="password-wrapper">
            <input
              id="signup-password"
              className="input-field"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>
        {error && (
          <div role="alert" className="form-error">{error}</div>
        )}
        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
          <span className="lang-en">{loading ? 'Signing up...' : 'Sign Up'}</span>
          <span className="lang-ne">{loading ? 'खाता खोल्दै...' : 'साइन अप'}</span>
        </button>
      </form>
      <div className="footer-text">
        <span className="lang-en">Already have an account? <a href="/auth/login">Sign In</a></span>
        <span className="lang-ne">खाता छ? <a href="/auth/login">साइन इन</a></span>
      </div>
    </div>
  )
}
