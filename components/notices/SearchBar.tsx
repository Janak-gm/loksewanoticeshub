'use client'

import { useState, useRef, useEffect } from 'react'
import { useLoko } from '@/lib/LokoContext'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

const suggestions = [
  { en: 'Nayak Subba vacancy', ne: 'नायक सुब्बा रिक्ति' },
  { en: 'Police Inspector result', ne: 'प्रहरी निरीक्षक नतिजा' },
  { en: 'Banking Assistant', ne: 'बैंकिङ सहायक' },
  { en: 'Section Officer', ne: 'शाखा अधिकृत' },
  { en: 'Teacher Service Commission', ne: 'शिक्षक सेवा आयोग' },
]

export function SearchBar({ value, onChange, placeholder = 'Search notices...' }: SearchBarProps) {
  const { lang } = useLoko()
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [filtered, setFiltered] = useState(suggestions)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (value.trim()) {
      const term = value.toLowerCase()
      const matches = suggestions.filter(s => 
        s.en.toLowerCase().includes(term) || s.ne.includes(term)
      )
      setFiltered(matches)
      setShowSuggestions(matches.length > 0)
    } else {
      setFiltered(suggestions)
      setShowSuggestions(false)
    }
  }, [value])

  return (
    <div ref={wrapperRef} className="relative flex-1 max-w-[340px]">
      <div className="flex items-center bg-muted border border-line rounded-lg px-3 py-2 gap-2 transition-colors focus-within:border-accent">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-4 h-4 flex-shrink-0 text-ink-3"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => value.trim() && setShowSuggestions(filtered.length > 0)}
          className="border-none bg-transparent outline-none text-small w-full text-ink"
          aria-label={lang === 'en' ? 'Search notices' : 'सूचना खोज्नुहोस्'}
          aria-autocomplete="list"
          role="combobox"
          aria-expanded={showSuggestions}
        />
      </div>
      
      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-card border border-line rounded-lg shadow-lg overflow-hidden z-50">
          {filtered.map((item, i) => (
            <button
              key={i}
              onClick={() => {
                onChange(lang === 'en' ? item.en : item.ne)
                setShowSuggestions(false)
              }}
              className="w-full text-left px-3 py-2 text-small text-ink hover:bg-muted transition-colors"
            >
              <span className="lang-en">{item.en}</span>
              <span className="lang-ne">{item.ne}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
