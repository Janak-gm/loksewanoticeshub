interface LoadingSkeletonProps {
  lines?: number
  type?: 'card' | 'text' | 'detail'
}

export function LoadingSkeleton({ lines = 3, type = 'card' }: LoadingSkeletonProps) {
  if (type === 'card') {
    return (
      <div className="card">
        <div className="skel skel-badge" />
        <div className="skel skel-h" style={{ width: '85%' }} />
        <div className="skel skel-h skel-w60" style={{ marginTop: 8 }} />
        {lines > 2 && <div className="skel skel-h skel-w40" style={{ marginTop: 4 }} />}
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
          <div className="skel" style={{ width: '35%', height: 12 }} />
        </div>
        <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
          <div className="skel" style={{ width: 80, height: 28, borderRadius: 'var(--radius-md)' }} />
          <div className="skel" style={{ width: 70, height: 28, borderRadius: 'var(--radius-md)' }} />
        </div>
      </div>
    )
  }

  if (type === 'detail') {
    return (
      <div className="card">
        <div className="skel skel-badge" />
        <div className="skel skel-h" style={{ width: '70%', height: 24 }} />
        <div className="skel skel-h" style={{ width: '40%', marginTop: 8 }} />
        <div style={{ marginTop: 20 }}>
          <div className="skel" style={{ width: '100%', height: 14, marginBottom: 10 }} />
          <div className="skel" style={{ width: '100%', height: 14, marginBottom: 10 }} />
          <div className="skel" style={{ width: '60%', height: 14 }} />
        </div>
      </div>
    )
  }

  return (
    <div>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skel"
          style={{ width: `${70 + Math.random() * 30}%`, height: 14, marginBottom: 10 }}
        />
      ))}
    </div>
  )
}
