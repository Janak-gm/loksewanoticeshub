'use client'

interface PostSelectorProps {
  posts: { id: number; title: string }[]
  selected: number[]
  onSelect: (ids: number[]) => void
}

export function PostSelector({ posts, selected, onSelect }: PostSelectorProps) {
  const toggle = (id: number) => {
    onSelect(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id])
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {posts.map((post) => {
        const isSelected = selected.includes(post.id)
        return (
          <label
            key={post.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 14px',
              border: `3px solid ${isSelected ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: 0,
              background: isSelected ? 'var(--accent-subtle)' : 'transparent',
              cursor: 'pointer',
              transition: 'none',
              fontSize: '0.875rem',
              color: isSelected ? 'var(--accent)' : 'var(--text)',
              fontWeight: isSelected ? 700 : 600,
              boxShadow: isSelected ? '3px 3px 0 #000' : 'none',
            }}
          >
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => toggle(post.id)}
              style={{ accentColor: 'var(--accent)', width: 18, height: 18 }}
            />
            {post.title}
          </label>
        )
      })}
      {posts.length === 0 && (
        <p style={{ color: 'var(--text-3)', fontSize: '0.875rem', fontWeight: 600 }}>
          No posts available for this category
        </p>
      )}
    </div>
  )
}
