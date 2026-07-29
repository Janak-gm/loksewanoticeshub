'use client'

import { createContext, useContext, useEffect, useState, useCallback } from 'react'

type Theme = 'light' | 'dark'
type Lang = 'en' | 'ne'

export interface UserPreference {
  categoryId: number
  categoryName: string
  postId: number
  postName: string
}

interface User {
  email: string
  name: string
}

interface AuthContextValue {
  user: User | null
  loading: boolean
  preferences: UserPreference[]
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>
  logout: () => void
  setPreferences: (prefs: UserPreference[]) => void
}

interface LokoContextValue {
  theme: Theme
  lang: Lang
  mounted: boolean
  toggleTheme: () => void
  toggleLang: () => void
  setTheme: (t: Theme) => void
  setLang: (l: Lang) => void
}

const LokoContext = createContext<LokoContextValue | null>(null)
const AuthContext = createContext<AuthContextValue | null>(null)

const DEMO_USER = { email: 'demo@loksewa.com', name: 'Demo User' }
const DEMO_PASSWORD = 'demo123'
const DEFAULT_PREFS: UserPreference[] = [
  { categoryId: 1, categoryName: 'Civil Service', postId: 1, postName: 'Nayak Subba' },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [preferences, setPreferencesState] = useState<UserPreference[]>(DEFAULT_PREFS)

  useEffect(() => {
    const saved = localStorage.getItem('loko-user')
    if (saved) {
      try { setUser(JSON.parse(saved)) } catch {}
    }
    const savedPrefs = localStorage.getItem('loko-prefs')
    if (savedPrefs) {
      try { setPreferencesState(JSON.parse(savedPrefs)) } catch {}
    }
    setLoading(false)
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    await new Promise(r => setTimeout(r, 300))
    if (email === DEMO_USER.email && password === DEMO_PASSWORD) {
      setUser(DEMO_USER)
      localStorage.setItem('loko-user', JSON.stringify(DEMO_USER))
      return { ok: true }
    }
    return { ok: false, error: 'Invalid email or password' }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('loko-user')
  }, [])

  const setPreferences = useCallback((prefs: UserPreference[]) => {
    setPreferencesState(prefs)
    localStorage.setItem('loko-prefs', JSON.stringify(prefs))
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, preferences, login, logout, setPreferences }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export function LokoProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light')
  const [lang, setLangState] = useState<Lang>('ne')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('loko-theme') as Theme | null
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light')

    const savedLang = localStorage.getItem('loko-lang') as Lang | null
    const initialLang = savedLang || 'ne'

    setThemeState(initialTheme)
    setLangState(initialLang)
    document.documentElement.setAttribute('data-theme', initialTheme)
    document.documentElement.setAttribute('data-lang', initialLang)
    document.documentElement.lang = initialLang
    setMounted(true)
  }, [])

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t)
    localStorage.setItem('loko-theme', t)
    document.documentElement.setAttribute('data-theme', t)
  }, [])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    localStorage.setItem('loko-lang', l)
    document.documentElement.setAttribute('data-lang', l)
    document.documentElement.lang = l
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }, [theme, setTheme])

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'ne' : 'en')
  }, [lang, setLang])

  return (
    <LokoContext.Provider value={{ theme, lang, mounted, toggleTheme, toggleLang, setTheme, setLang }}>
      {children}
    </LokoContext.Provider>
  )
}

export function useLoko() {
  const ctx = useContext(LokoContext)
  if (!ctx) throw new Error('useLoko must be used within LokoProvider')
  return ctx
}
