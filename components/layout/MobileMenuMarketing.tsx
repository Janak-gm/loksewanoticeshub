'use client'

import { useLoko, useAuth } from '@/lib/LokoContext'

interface MobileMenuMarketingProps {
  isOpen: boolean
  onClose: () => void
}

export function MobileMenuMarketing({ isOpen, onClose }: MobileMenuMarketingProps) {
  const { lang, toggleLang, theme, toggleTheme } = useLoko()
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

      <div className="mobile-menu-actions">
        <button className="lang-toggle" onClick={toggleLang}>
          <span className="dot" />
          {lang === 'en' ? 'NE' : 'EN'}
        </button>
        <button className="icon-btn" onClick={toggleTheme}>
          <svg className="icon-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          <svg className="icon-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/></svg>
        </button>
      </div>

      <nav className="mobile-menu-nav">
        <a href="/" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span className="lang-en">Home</span><span className="lang-ne">गृह</span>
        </a>
        <a href="/notices" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>
          <span className="lang-en">Notices</span><span className="lang-ne">सूचनाहरू</span>
        </a>
        <a href="/syllabus" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
          <span className="lang-en">Syllabus</span><span className="lang-ne">पाठ्यक्रम</span>
        </a>
        <a href="/resources" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          <span className="lang-en">Resources</span><span className="lang-ne">स्रोतहरू</span>
        </a>

        {!loading && user && (
          <>
            <div className="mobile-menu-divider" />
            <a href="/dashboard/notices" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
              <span className="lang-en">Dashboard</span><span className="lang-ne">ड्यासबोर्ड</span>
            </a>
            <a href="/dashboard/bookmarks" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
              <span className="lang-en">Bookmarks</span><span className="lang-ne">बुकमार्क</span>
            </a>
          </>
        )}
      </nav>

      <div className="mobile-menu-auth">
        {!loading && !user ? (
          <>
            <a href="/auth/login" className="btn btn-ghost" onClick={onClose}>
              <span className="lang-en">Log in</span><span className="lang-ne">लगइन</span>
            </a>
            <a href="/auth/signup" className="btn btn-primary" onClick={onClose}>
              <span className="lang-en">Sign up</span><span className="lang-ne">साइन अप</span>
            </a>
          </>
        ) : !loading ? (
          <a href="#" className="btn btn-ghost" onClick={(e) => { e.preventDefault(); handleLogout(); }}>
            <span className="lang-en">Log out</span><span className="lang-ne">साइन आउट</span>
          </a>
        ) : null}
      </div>

      <div className="mobile-menu-email">
        {!loading && user ? user.email : ''}
      </div>
    </div>
  )
}
