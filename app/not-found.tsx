import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center', padding: 40 }}>
      <h1 style={{ fontFamily: 'var(--display)', fontSize: '6rem', fontWeight: 800, color: 'var(--accent)', lineHeight: 1, marginBottom: 8 }}>404</h1>
      <h2 style={{ fontFamily: 'var(--display)', fontSize: '1.5rem', fontWeight: 600, color: 'var(--text)', marginBottom: 12 }}>Page not found</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: 24, maxWidth: 360 }}>
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link href="/" className="btn btn-primary">Go Home</Link>
    </div>
  )
}
