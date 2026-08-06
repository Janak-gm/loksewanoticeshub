'use client'

import Link from 'next/link'
import { useLoko, useAuth } from '@/lib/LokoContext'

interface MobileMenuMarketingProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenuMarketing({ isOpen, onClose }: MobileMenuMarketingProps) {
  const { lang } = useLoko()
  const { user, loading, logout } = useAuth()

  if (!isOpen) return null

  const handleLogout = () => {
    logout()
    onClose()
  }

  return (
    <div className="mobile-menu-overlay">
      <button onClick={onClose} className="mobile-menu-close" aria-label="Close menu">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
      </button>

      {!loading && user && (
        <div style={{ padding: '0 24px 16px', borderBottom: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="mobile-menu-avatar">{user.name.charAt(0)}</div>
            <div>
              <div className="mobile-menu-name">{user.name}</div>
              <div className="mobile-menu-email">{user.email}</div>
            </div>
          </div>
        </div>
      )}

      <nav className="mobile-menu-nav">
        <Link href="/" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span className="lang-en">Home</span><span className="lang-ne">गृह पृष्ठ</span>
        </Link>
        <Link href="/notices" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>
          <span className="lang-en">All Notices</span><span className="lang-ne">सबै सूचना</span>
        </Link>
        <Link href="/syllabus" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
          <span className="lang-en">Syllabus</span><span className="lang-ne">पाठ्यक्रम</span>
        </Link>
        <Link href="/resources" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <span className="lang-en">Resources</span><span className="lang-ne">स्रोतहरू</span>
        </Link>

        {!loading && user && (
          <>
            <div className="mobile-menu-divider" />
            <Link href="/dashboard/notices" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
              <span className="lang-en">Dashboard</span><span className="lang-ne">ड्यासबोर्ड</span>
            </Link>
            <Link href="/dashboard/bookmarks" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
              <span className="lang-en">Bookmarks</span><span className="lang-ne">बुकमार्क</span>
            </Link>
            <div className="mobile-menu-divider" />
            <Link href="/settings" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              <span className="lang-en">Settings</span><span className="lang-ne">सेटिङ्स</span>
            </Link>
            <Link href="/faq" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              <span className="lang-en">Help</span><span className="lang-ne">मद्दत</span>
            </Link>
            <a href="#" onClick={(e) => { e.preventDefault(); handleLogout(); }} style={{ color: 'var(--red)' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
              <span className="lang-en">Sign Out</span><span className="lang-ne">साइन आउट</span>
            </a>
          </>
        )}
      </nav>

      {!loading && !user && (
        <div className="mobile-menu-auth">
          <Link href="/auth/login" className="btn btn-ghost" onClick={onClose}>
            <span className="lang-en">Log in</span><span className="lang-ne">लगइन</span>
          </Link>
          <Link href="/auth/signup" className="btn btn-primary" onClick={onClose}>
            <span className="lang-en">Sign up</span><span className="lang-ne">साइन अप</span>
          </Link>
        </div>
      )}
    </div>
  )
}
