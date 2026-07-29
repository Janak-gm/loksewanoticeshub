import type { Metadata } from 'next'
import { LoginForm } from '@/components/auth/LoginForm'

export const metadata: Metadata = {
  title: 'Login',
  description: 'Sign in to Loksewa Notice Hub to access your personalized notice feed, bookmarks, and preferences.',
  openGraph: {
    title: 'Login | Loksewa Notice Hub',
    description: 'Sign in to Loksewa Notice Hub for personalized notice tracking.',
    type: 'website',
  },
}

export default function LoginPage() {
  return (
    <div className="auth-wrap" style={{ minHeight: '100vh', padding: 40 }}>
      <LoginForm />
    </div>
  )
}
