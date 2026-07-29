'use client'

interface CategorySelectorProps {
  categories: { id: number; name: string }[]
  selected: number | null
  onSelect: (id: number) => void
}

export function CategorySelector({ categories, selected, onSelect }: CategorySelectorProps) {
  return (
    <div
      style={{
        display: 'grid',
        gap: 10,
        gridTemplateColumns: '1fr 1fr',
      }}
    >
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          style={{
            padding: '16px 20px',
            border: `1.5px solid ${selected === cat.id ? 'var(--accent)' : 'var(--border)'}`,
            borderRadius: 'var(--radius-md)',
            background: selected === cat.id ? 'var(--accent-subtle)' : 'var(--bg-elevated)',
            color: selected === cat.id ? 'var(--accent)' : 'var(--text)',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            fontSize: '0.875rem',
            cursor: 'pointer',
            transition: 'var(--transition)',
            textAlign: 'center',
          }}
        >
          {cat.name}
        </button>
      ))}
    </div>
  )
}
