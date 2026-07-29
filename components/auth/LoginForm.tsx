'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/LokoContext'

export function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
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
          <label><span className="lang-en">Email</span><span className="lang-ne">इमेल</span></label>
          <input
            className="input-field"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <label><span className="lang-en">Password</span><span className="lang-ne">पासवर्ड</span></label>
          <input
            className="input-field"
            type="password"
            placeholder="..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && (
          <div style={{ fontSize: '0.8125rem', color: 'var(--red)', textAlign: 'center' }}>{error}</div>
        )}

        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
          <span className="lang-en">{loading ? 'Signing in...' : 'Sign In'}</span>
          <span className="lang-ne">{loading ? 'प्रवेश गर्दै...' : 'साइन इन'}</span>
        </button>
      </form>

      <div style={{ marginTop: 16, fontSize: '0.75rem', color: 'var(--text-3)', textAlign: 'center', lineHeight: 1.6 }}>
        <span className="lang-en">
          Demo: <strong>demo@loksewa.com</strong> / <strong>demo123</strong>
        </span>
        <span className="lang-ne">
          डेमो: <strong>demo@loksewa.com</strong> / <strong>demo123</strong>
        </span>
      </div>

      <div className="footer-text" style={{ marginTop: 16 }}>
        <span className="lang-en">Don&apos;t have an account? <a href="/auth/signup">Sign Up</a></span>
        <span className="lang-ne">खाता छैन? <a href="/auth/signup">साइन अप</a></span>
      </div>
    </div>
  )
}
