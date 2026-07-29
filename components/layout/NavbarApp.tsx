'use client'

import { useState } from 'react'
import { useLoko } from '@/lib/LokoContext'
import { UserMenuDropdown } from './UserMenuDropdown'
import { MobileMenuApp } from './MobileMenuApp'

export function NavbarApp() {
  const { theme, toggleTheme, lang, toggleLang } = useLoko()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/notices?q=${encodeURIComponent(searchQuery.trim())}`
    }
  }

  return (
    <>
      <nav className="nav-app">
        <div className="nav-app-inner">
          <a href="/" className="nav-app-logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            <span className="lang-en">Loksewa <span className="a">Notice</span> Hub</span>
            <span className="lang-ne">लोकसेवा <span className="a">नोटिस</span> हब</span>
          </a>

          <form className="nav-app-search" onSubmit={handleSearch}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="search" placeholder="Search notices..." aria-label="Search notices" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          </form>

          <div className="nav-app-links">
            <a href="/notices"><span className="lang-en">Notices</span><span className="lang-ne">सूचनाहरू</span></a>
            <a href="/syllabus"><span className="lang-en">Syllabus</span><span className="lang-ne">पाठ्यक्रम</span></a>
            <a href="/dashboard"><span className="lang-en">Dashboard</span><span className="lang-ne">ड्यासबोर्ड</span></a>
          </div>

          <div className="nav-app-actions">
            <button className="lang-toggle" onClick={toggleLang} aria-label={`Switch language to ${lang === 'en' ? 'Nepali' : 'English'}`}>
              <span className="dot" />
              {lang === 'en' ? 'NE' : 'EN'}
            </button>
            <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>
              <svg className="icon-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
              <svg className="icon-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
            </button>
            <UserMenuDropdown />
            <button className="nav-app-hamburger" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
          </div>
        </div>
      </nav>
      <MobileMenuApp isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
