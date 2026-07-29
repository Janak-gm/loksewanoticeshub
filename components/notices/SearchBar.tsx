'use client'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export function SearchBar({ value, onChange, placeholder = 'Search notices...' }: SearchBarProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        flex: 1,
        maxWidth: 340,
        background: 'var(--bg-muted)',
        border: '1.5px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        padding: 'var(--space-2) var(--space-3)',
        gap: 'var(--space-2)',
        transition: 'var(--transition)',
      }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: 16, height: 16, flexShrink: 0, color: 'var(--text-muted)' }}
      >
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          border: 'none',
          background: 'transparent',
          outline: 'none',
          fontFamily: 'var(--font-body)',
          fontSize: '0.8125rem',
          width: '100%',
          color: 'var(--text)',
        }}
      />
    </div>
  )
}
