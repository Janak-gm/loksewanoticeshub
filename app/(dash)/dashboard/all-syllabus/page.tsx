'use client'

import { useState } from 'react'

const allSyllabuses = [
  { id: 1, title: 'Nayak Subba — 2081', post: 'Nayak Subba', cat: 'Civil Service', version: 2 },
  { id: 2, title: 'Section Officer — 2081', post: 'Section Officer', cat: 'Civil Service', version: 1 },
  { id: 3, title: 'Kharidar — 2081', post: 'Kharidar', cat: 'Civil Service', version: 1 },
  { id: 4, title: 'Banking Assistant — 2081', post: 'Banking Assistant', cat: 'Banking', version: 3 },
  { id: 5, title: 'Banking Officer — 2081', post: 'Banking Officer', cat: 'Banking', version: 2 },
  { id: 6, title: 'Police Inspector — 2081', post: 'Police Inspector', cat: 'Police', version: 2 },
  { id: 7, title: 'Police Constable — 2081', post: 'Police Constable', cat: 'Police', version: 1 },
  { id: 8, title: 'Secondary Teacher — 2081', post: 'Secondary Teacher', cat: 'Education', version: 1 },
  { id: 9, title: 'Staff Nurse — 2081', post: 'Staff Nurse', cat: 'Health', version: 1 },
  { id: 10, title: 'Health Inspector — 2081', post: 'Health Inspector', cat: 'Health', version: 1 },
]

const categories: { key: string; en: string; ne: string }[] = [
  { key: 'All', en: 'All', ne: 'सबै' },
  { key: 'Civil Service', en: 'Civil Service', ne: 'निजामती सेवा' },
  { key: 'Banking', en: 'Banking', ne: 'बैंकिङ' },
  { key: 'Police', en: 'Police', ne: 'प्रहरी' },
  { key: 'Education', en: 'Education', ne: 'शिक्षा' },
  { key: 'Health', en: 'Health', ne: 'स्वास्थ्य' },
]

export default function DashAllSyllabusPage() {
  const [activeCat, setActiveCat] = useState('All')

  const filtered = activeCat === 'All' ? allSyllabuses : allSyllabuses.filter(s => s.cat === activeCat)

  return (
    <div>
      <h1 className="section-title" style={{ marginBottom: 4 }}>
        <span className="lang-en">All Syllabus</span>
        <span className="lang-ne">सबै पाठ्यक्रमहरू</span>
      </h1>
      <p className="section-sub" style={{ marginBottom: 24 }}>
        <span className="lang-en">Browse every exam syllabus.</span>
        <span className="lang-ne">सबै परीक्षा पाठ्यक्रमहरू हेर्नुहोस्।</span>
      </p>

      <div className="pills" style={{ marginBottom: 16 }}>
        {categories.map(cat => (
          <button key={cat.key} className={`pill${activeCat === cat.key ? ' active' : ''}`} onClick={() => setActiveCat(cat.key)}>
            <span className="lang-en">{cat.en}</span>
            <span className="lang-ne">{cat.ne}</span>
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.map((s) => (
          <div key={s.id} className="card card-hover" style={{ cursor: 'default', padding: 'var(--s-3) var(--s-4)' }}>
            <div style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '0.9375rem', color: 'var(--text)', marginBottom: 4 }}>{s.title}</div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-3)' }}>{s.post} &middot; {s.cat} &middot; v{s.version}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
