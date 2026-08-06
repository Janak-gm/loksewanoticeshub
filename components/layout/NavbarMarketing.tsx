'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useLoko, useAuth } from '@/lib/LokoContext'
import { usePathname, useRouter } from 'next/navigation'
import { MobileMenuMarketing } from './MobileMenuMarketing'

export function NavbarMarketing() {
  const { theme, toggleTheme, lang, toggleLang } = useLoko()
  const { user, loading, logout } = useAuth()
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [confirmLogout, setConfirmLogout] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [open])

  const handleLogout = () => {
    setOpen(false)
    logout()
    router.push('/')
  }

  const links = [
    { href: '/', labelEn: 'Home', labelNe: 'गृह' },
    { href: '/notices', labelEn: 'Notices', labelNe: 'सूचनाहरू' },
    { href: '/syllabus', labelEn: 'Syllabus', labelNe: 'पाठ्यक्रम' },
  ]

  const menuItems = [
    { href: '/dashboard/notices', labelEn: 'Dashboard', labelNe: 'ड्यासबोर्ड', icon: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>' },
    { href: '/', labelEn: 'Main Site', labelNe: 'मुख्य साइट', icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>' },
    { href: '/dashboard/bookmarks', labelEn: 'Bookmarks', labelNe: 'बुकमार्क', icon: '<path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>' },
  ]

  return (
    <>
    <nav className="nav-mkt">
      <div className="nav-mkt-inner">
        <Link href={user ? '/dashboard/notices' : '/'} className="nav-mkt-logo" aria-label="Loksewa Notice Hub home">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          <span className="lang-en">Loksewa <span className="a">Notice</span> Hub</span>
            <span className="lang-ne">लोकसेवा <span className="a">नोटिस</span> हब</span>
        </Link>

        <div className="nav-mkt-links">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? 'active' : ''}
            >
              <span className="lang-en">{link.labelEn}</span>
              <span className="lang-ne">{link.labelNe}</span>
            </Link>
          ))}
        </div>

        <div className="nav-mkt-actions">
          <button className="lang-toggle" onClick={toggleLang} aria-label={`Switch language to ${lang === 'en' ? 'Nepali' : 'English'}`}>
            <span className="dot" />
            {lang === 'en' ? 'NE' : 'EN'}
          </button>
          <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
            <svg className="icon-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            <svg className="icon-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
          </button>
          <button className="nav-mkt-hamburger" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>

          {!loading && user ? (
            <div className="user-menu" ref={ref}>
              <button className="dash-avatar" onClick={() => setOpen(!open)} aria-label="User menu" aria-expanded={open}>
                {user.name.charAt(0)}
              </button>
              {open && (
                <div className="user-menu-dropdown" role="menu">
                  <div className="user-menu-header">
                    <div className="user-menu-avatar">{user.name.charAt(0)}</div>
                    <div>
                      <div className="user-menu-name">{user.name}</div>
                      <div className="user-menu-email">{user.email}</div>
                    </div>
                  </div>
                  <div className="user-menu-items">
                    {menuItems.map((item) => (
                      <Link key={item.href} href={item.href} role="menuitem" onClick={() => setOpen(false)}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: item.icon }} />
                        <span className="lang-en">{item.labelEn}</span>
                        <span className="lang-ne">{item.labelNe}</span>
                      </Link>
                    ))}
                    <div className="user-menu-divider" />
                    <a href="#" role="menuitem" onClick={(e) => { e.preventDefault(); setOpen(false); setConfirmLogout(true); }} className="user-menu-signout">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                      <span className="lang-en">Log out</span>
                      <span className="lang-ne">साइन आउट</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/auth/login" className="btn btn-ghost btn-sm">
                <span className="lang-en">Log in</span>
                <span className="lang-ne">लगइन</span>
              </Link>
              <Link href="/auth/signup" className="btn btn-primary btn-sm">
                <span className="lang-en">Sign up</span>
                <span className="lang-ne">साइन अप</span>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
    {confirmLogout && (
      <div className="confirm-overlay">
        <div className="confirm-modal">
          <div className="confirm-title">
            <span className="lang-en">Log out?</span>
            <span className="lang-ne">साइन आउट गर्ने?</span>
          </div>
          <p className="confirm-desc">
            <span className="lang-en">Are you sure you want to log out?</span>
            <span className="lang-ne">के तपाईं साइन आउट गर्न निश्चित हुनुहुन्छ?</span>
          </p>
          <div className="confirm-actions">
            <button className="btn btn-ghost" onClick={() => setConfirmLogout(false)}>
              <span className="lang-en">No</span>
              <span className="lang-ne">होइन</span>
            </button>
            <button className="btn btn-primary" onClick={handleLogout} style={{ background: 'var(--red)', borderColor: 'var(--red)' }}>
              <span className="lang-en">Yes, log out</span>
              <span className="lang-ne">हो, साइन आउट</span>
            </button>
          </div>
        </div>
      </div>
    )}
    <MobileMenuMarketing isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
