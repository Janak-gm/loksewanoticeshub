'use client'

import { useState } from 'react'
import { SignupForm } from '@/components/auth/SignupForm'
import { PreferenceWizard } from '@/components/auth/PreferenceWizard'

export default function SignupPage() {
  const [step, setStep] = useState<'auth' | 'prefs'>('auth')

  if (step === 'prefs') {
    return (
      <div className="auth-wrap" style={{ minHeight: '100vh', padding: 40 }}>
        <PreferenceWizard onComplete={() => { window.location.href = '/dashboard' }} />
      </div>
    )
  }

  return (
    <div className="auth-wrap" style={{ minHeight: '100vh', padding: 40 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%', alignItems: 'center' }}>
        <SignupForm />
        <button
          className="btn btn-ghost"
          onClick={() => setStep('prefs')}
          style={{ alignSelf: 'center' }}
        >
          Skip to preferences (demo)
        </button>
      </div>
    </div>
  )
}
