'use client'

interface CategorySelectorProps {
  categories: { id: number; name: string }[]
  selected: number[]
  onSelect: (ids: number[]) => void
}

export function CategorySelector({ categories, selected, onSelect }: CategorySelectorProps) {
  const toggle = (id: number) => {
    if (selected.includes(id)) {
      onSelect(selected.filter(s => s !== id))
    } else {
      onSelect([...selected, id])
    }
  }

  return (
    <div style={{ display: 'grid', gap: 10, gridTemplateColumns: '1fr 1fr' }}>
      {categories.map((cat) => {
        const isSelected = selected.includes(cat.id)
        return (
          <button
            key={cat.id}
            onClick={() => toggle(cat.id)}
            style={{
              padding: '16px 20px',
              border: `3px solid ${isSelected ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: 0,
              background: isSelected ? 'var(--accent)' : 'var(--bg-card)',
              color: isSelected ? '#fff' : 'var(--text)',
              fontFamily: 'var(--body)',
              fontWeight: 700,
              fontSize: '0.875rem',
              cursor: 'pointer',
              transition: 'none',
              textAlign: 'center',
              boxShadow: isSelected ? '4px 4px 0 #000' : '3px 3px 0 #000',
              textTransform: 'uppercase',
              letterSpacing: '-.01em',
            }}
          >
            {cat.name}
          </button>
        )
      })}
    </div>
  )
}
