'use client'

interface PreferenceConfirmationProps {
  category: string
  posts: string[]
  onConfirm: () => void
  onBack: () => void
}

export function PreferenceConfirmation({ category, posts, onConfirm, onBack }: PreferenceConfirmationProps) {
  return (
    <div>
      <p className="sub" style={{ marginBottom: 20 }}>
        You're following <strong>{category}</strong> with {posts.length} post{posts.length > 1 ? 's' : ''}
      </p>
      <div className="cart" style={{ marginBottom: 20 }}>
        <p
          style={{
            fontSize: '0.8125rem',
            color: 'var(--text-muted)',
            marginBottom: 12,
            fontWeight: 600,
          }}
        >
          Selected Posts:
        </p>
        <div className="tag-row">
          {posts.map((p, i) => (
            <span key={i} className="badge badge-v">
              {p}
            </span>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn btn-ghost" onClick={onBack} style={{ flex: 1 }}>
          Back
        </button>
        <button className="btn btn-primary" onClick={onConfirm} style={{ flex: 1 }}>
          Done
        </button>
      </div>
    </div>
  )
}
