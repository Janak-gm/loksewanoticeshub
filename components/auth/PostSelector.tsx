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
      {posts.map((post) => (
        <label
          key={post.id}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 14px',
            border: `1.5px solid ${selected.includes(post.id) ? 'var(--accent)' : 'var(--border)'}`,
            borderRadius: 'var(--radius-md)',
            background: selected.includes(post.id) ? 'var(--accent-subtle)' : 'transparent',
            cursor: 'pointer',
            transition: 'var(--transition)',
            fontSize: '0.875rem',
            color: selected.includes(post.id) ? 'var(--accent)' : 'var(--text)',
            fontWeight: selected.includes(post.id) ? 600 : 400,
          }}
        >
          <input
            type="checkbox"
            checked={selected.includes(post.id)}
            onChange={() => toggle(post.id)}
            style={{ accentColor: 'var(--accent)' }}
          />
          {post.title}
        </label>
      ))}
      {posts.length === 0 && (
        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          No posts available for this category
        </p>
      )}
    </div>
  )
}
