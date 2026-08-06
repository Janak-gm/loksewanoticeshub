'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/LokoContext'

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = await login(email, password)
    setLoading(false)
    if (result.ok) {
      router.push('/dashboard/notices')
    } else {
      setError(result.error || 'Login failed')
    }
  }

  return (
    <div className="auth-card">
      <h2>
        <span className="lang-en">Sign In</span>
        <span className="lang-ne">साइन इन</span>
      </h2>
      <p className="sub">
        <span className="lang-en">Welcome back to Loksewa Notice Hub</span>
        <span className="lang-ne">लोकसेवा नोटिस हबमा फेरि स्वागत छ</span>
      </p>

      <form onSubmit={handleSubmit} className="auth-fields">
        <div className="input-group">
          <label htmlFor="login-email"><span className="lang-en">Email</span><span className="lang-ne">इमेल</span></label>
          <input
            id="login-email"
            className="input-field"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            aria-describedby={error ? 'login-error' : undefined}
          />
        </div>
        <div className="input-group">
          <label htmlFor="login-password"><span className="lang-en">Password</span><span className="lang-ne">पासवर्ड</span></label>
          <div className="password-wrapper">
            <input
              id="login-password"
              className="input-field"
              type={showPassword ? 'text' : 'password'}
              placeholder="..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              aria-describedby={error ? 'login-error' : undefined}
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
          <div id="login-error" role="alert" className="form-error">{error}</div>
        )}

        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
          <span className="lang-en">{loading ? 'Signing in...' : 'Sign In'}</span>
          <span className="lang-ne">{loading ? 'प्रवेश गर्दै...' : 'साइन इन'}</span>
        </button>
      </form>

      <div className="demo-credentials">
        <span className="lang-en">
          Demo: <strong>demo@loksewa.com</strong> / <strong>demo123</strong>
        </span>
        <span className="lang-ne">
          डेमो: <strong>demo@loksewa.com</strong> / <strong>demo123</strong>
        </span>
      </div>

      <div className="footer-text">
        <span className="lang-en">Don&apos;t have an account? <a href="/auth/signup">Sign Up</a></span>
        <span className="lang-ne">खाता छैन? <a href="/auth/signup">साइन अप</a></span>
      </div>
    </div>
  )
}
