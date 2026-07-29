import { LoginForm } from '@/components/auth/LoginForm'

export default function LoginPage() {
  return (
    <div className="auth-wrap" style={{ minHeight: '100vh', padding: 40 }}>
      <LoginForm />
    </div>
  )
}
