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
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => toggle(cat.id)}
          style={{
            padding: '16px 20px',
            border: `1.5px solid ${selected.includes(cat.id) ? 'var(--accent)' : 'var(--border)'}`,
            borderRadius: 'var(--r-md)',
            background: selected.includes(cat.id) ? 'var(--accent-subtle)' : 'var(--bg-card)',
            color: selected.includes(cat.id) ? 'var(--accent)' : 'var(--text)',
            fontFamily: 'var(--body)',
            fontWeight: 600,
            fontSize: '0.875rem',
            cursor: 'pointer',
            transition: 'all .15s var(--ease)',
            textAlign: 'center',
          }}
        >
          {cat.name}
        </button>
      ))}
    </div>
  )
}
