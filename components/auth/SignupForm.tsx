'use client'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { GoogleSignInButton } from './GoogleSignInButton'

export function SignupForm() {
  return (
    <div className="auth-card">
      <h2>Create Account</h2>
      <p className="sub">Join Loksewa Notice Hub</p>
      <GoogleSignInButton />
      <div className="divider">or</div>
      <div className="auth-fields">
        <Input label="Full Name" type="text" placeholder="Your name" />
        <Input label="Email" type="email" placeholder="you@example.com" />
        <Input label="Password" type="password" placeholder="Create a password" />
        <Button variant="primary" style={{ width: '100%', justifyContent: 'center' }}>
          Sign Up
        </Button>
      </div>
      <div className="footer-text">
        Already have an account? <a href="/auth/login">Sign In</a>
      </div>
    </div>
  )
}
