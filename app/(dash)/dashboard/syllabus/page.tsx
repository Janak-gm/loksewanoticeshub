'use client'

import { useAuth } from '@/lib/LokoContext'

export default function DashSyllabusPage() {
  const { preferences } = useAuth()

  const allSyllabuses = [
    { title: 'Nayak Subba — 2081', post: 'Nayak Subba', cat: 'Civil Service', version: 2 },
    { title: 'Section Officer — 2081', post: 'Section Officer', cat: 'Civil Service', version: 1 },
    { title: 'Kharidar — 2081', post: 'Kharidar', cat: 'Civil Service', version: 1 },
    { title: 'Banking Assistant — 2081', post: 'Banking Assistant', cat: 'Banking', version: 3 },
    { title: 'Police Inspector — 2081', post: 'Police Inspector', cat: 'Police', version: 2 },
    { title: 'Staff Nurse — 2081', post: 'Staff Nurse', cat: 'Health', version: 1 },
  ]

  const prefNames = preferences.map(p => p.postName)
  const filtered = allSyllabuses.filter(s => prefNames.includes(s.post))

  return (
    <div>
      <h1 className="section-title" style={{ marginBottom: 4 }}>
        <span className="lang-en">My Syllabus</span>
        <span className="lang-ne">मेरा पाठ्यक्रमहरू</span>
      </h1>
      <p className="section-sub" style={{ marginBottom: 24 }}>
        <span className="lang-en">Syllabuses for your selected posts.</span>
        <span className="lang-ne">तपाईंको चयन गरिएको पदका पाठ्यक्रमहरू।</span>
      </p>
      {filtered.length === 0 ? (
        <div className="empty-state" style={{ marginTop: 32 }}>
          <div className="empty-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <h3><span className="lang-en">No syllabuses yet</span><span className="lang-ne">कुनै पाठ्यक्रम छैन</span></h3>
          <p><span className="lang-en">Add posts to your preferences to see their syllabuses.</span><span className="lang-ne">आफ्नो प्राथमिकताहरूमा पदहरू थप्नुहोस्।</span></p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map((s, i) => (
            <div key={i} className="card card-hover" style={{ cursor: 'default', padding: 'var(--s-3) var(--s-4)' }}>
              <div style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '0.9375rem', color: 'var(--text)', marginBottom: 4 }}>{s.title}</div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-3)' }}>{s.post} &middot; {s.cat} &middot; v{s.version}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
