'use client'

interface MobileMenuMarketingProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenuMarketing({ isOpen, onClose }: MobileMenuMarketingProps) {
  if (!isOpen) return null

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background: 'var(--bg-elevated)',
        display: 'flex',
        flexDirection: 'column',
        padding: '80px 24px 24px',
      }}
    >
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--text)',
          padding: 8,
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 24, height: 24 }}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 16, fontSize: '1.125rem' }}>
        <a href="/notices" onClick={onClose}>Notices</a>
        <a href="/syllabus" onClick={onClose}>Syllabus</a>
        <a href="#" onClick={onClose}>Sources</a>
        <a href="/auth/login" onClick={onClose} style={{ marginTop: 24 }}>Sign in</a>
        <a href="/auth/signup" onClick={onClose}>Get Started</a>
      </nav>
    </div>
  )
}
