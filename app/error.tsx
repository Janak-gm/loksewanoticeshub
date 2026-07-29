'use client'

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center', padding: 40 }}>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: '1.5rem', fontWeight: 600, color: 'var(--text)', marginBottom: 12 }}>Something went wrong</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24, maxWidth: 360 }}>
        An unexpected error occurred. Please try again.
      </p>
      <button className="btn btn-primary" onClick={reset}>Try Again</button>
    </div>
  )
}
