'use client'

import { useState } from 'react'
import { useAuth, type UserPreference } from '@/lib/LokoContext'

const categories = [
  { id: 1, nameEn: 'Civil Service', nameNe: 'निजामती सेवा', posts: [{ id: 1, nameEn: 'Nayak Subba', nameNe: 'नायक सुब्बा' }, { id: 2, nameEn: 'Section Officer', nameNe: 'शाखा अधिकृत' }, { id: 3, nameEn: 'Kharidar', nameNe: 'खरिदार' }] },
  { id: 2, nameEn: 'Banking', nameNe: 'बैंकिङ', posts: [{ id: 4, nameEn: 'Banking Assistant', nameNe: 'बैंकिङ सहायक' }, { id: 5, nameEn: 'Banking Officer', nameNe: 'बैंकिङ अधिकृत' }] },
  { id: 3, nameEn: 'Police', nameNe: 'प्रहरी', posts: [{ id: 6, nameEn: 'Police Inspector', nameNe: 'प्रहरी निरीक्षक' }, { id: 7, nameEn: 'Police Constable', nameNe: 'प्रहरी जवान' }] },
  { id: 4, nameEn: 'Education', nameNe: 'शिक्षा', posts: [{ id: 8, nameEn: 'Secondary Teacher', nameNe: 'माध्यमिक शिक्षक' }, { id: 9, nameEn: 'Primary Teacher', nameNe: 'प्राथमिक शिक्षक' }] },
  { id: 5, nameEn: 'Health', nameNe: 'स्वास्थ्य', posts: [{ id: 10, nameEn: 'Staff Nurse', nameNe: 'स्टाफ नर्स' }, { id: 11, nameEn: 'Health Inspector', nameNe: 'स्वास्थ्य निरीक्षक' }] },
]

export default function DashPreferencesPage() {
  const { preferences, setPreferences } = useAuth()
  const [selected, setSelected] = useState<UserPreference[]>(preferences)
  const [activeCat, setActiveCat] = useState<number | null>(null)
  const [saved, setSaved] = useState(false)

  const togglePost = (catId: number, catName: string, postId: number, postName: string) => {
    setSelected(prev => {
      const exists = prev.some(p => p.postId === postId)
      if (exists) return prev.filter(p => p.postId !== postId)
      return [...prev, { categoryId: catId, categoryName: catName, postId, postName }]
    })
    setSaved(false)
  }

  const isSelected = (postId: number) => selected.some(p => p.postId === postId)

  const handleSave = () => {
    setPreferences(selected)
    setSaved(true)
  }

  return (
    <div>
      <h1 className="section-title" style={{ marginBottom: 4 }}>
        <span className="lang-en">My Preferences</span>
        <span className="lang-ne">मेरा प्राथमिकताहरू</span>
      </h1>
      <p className="section-sub" style={{ marginBottom: 24 }}>
        <span className="lang-en">Select the posts you are preparing for. You can select multiple.</span>
        <span className="lang-ne">तपाईं तयारी गरिरहेको पदहरू चयन गर्नुहोस्। तपाईं धेरै चयन गर्न सक्नुहुन्छ।</span>
      </p>

      <div className="pills" style={{ marginBottom: 16 }}>
        {categories.map(cat => (
          <button
            key={cat.id}
            className={`pill${activeCat === cat.id ? ' active' : ''}`}
            onClick={() => setActiveCat(activeCat === cat.id ? null : cat.id)}
          >
            <span className="lang-en">{cat.nameEn}</span>
            <span className="lang-ne">{cat.nameNe}</span>
          </button>
        ))}
      </div>

      {activeCat && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
          {categories.find(c => c.id === activeCat)?.posts.map(post => (
            <label
              key={post.id}
              className="card"
              style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: 'var(--s-3) var(--s-4)',
                cursor: 'pointer', transition: 'all .15s var(--ease)',
                background: isSelected(post.id) ? 'var(--accent-subtle)' : 'var(--bg-card)',
                borderColor: isSelected(post.id) ? 'var(--accent)' : 'var(--border)',
              }}
            >
              <input
                type="checkbox"
                checked={isSelected(post.id)}
                onChange={() => togglePost(activeCat, categories.find(c => c.id === activeCat)!.nameEn, post.id, post.nameEn)}
                style={{ accentColor: 'var(--accent)', width: 16, height: 16 }}
              />
              <span style={{ fontSize: '1rem', color: 'var(--text)' }}>
                <span className="lang-en">{post.nameEn}</span>
                <span className="lang-ne">{post.nameNe}</span>
              </span>
            </label>
          ))}
        </div>
      )}

      {selected.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: '.8125rem', fontWeight: 600, color: 'var(--text-3)', marginBottom: 8 }}>
            <span className="lang-en">Selected posts:</span>
            <span className="lang-ne">चयन गरिएका पदहरू:</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {selected.map(p => (
              <span key={p.postId} className="badge badge-v" style={{ cursor: 'pointer', padding: '4px 12px', fontSize: '.8125rem' }} onClick={() => togglePost(p.categoryId, p.categoryName, p.postId, p.postName)}>
                <span className="lang-en">{p.postName}</span>
                <span className="lang-ne">{p.postName}</span> &times;
              </span>
            ))}
          </div>
        </div>
      )}

      <button className="btn btn-primary" onClick={handleSave} style={{ minWidth: 120 }}>
        {saved ? (
          <>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}><polyline points="20 6 9 17 4 12"/></svg>
            <span className="lang-en">Saved!</span>
            <span className="lang-ne">सुरक्षित!</span>
          </>
        ) : (
          <>
            <span className="lang-en">Save preferences</span>
            <span className="lang-ne">प्राथमिकताहरू सुरक्षित गर्नुहोस्</span>
          </>
        )}
      </button>
    </div>
  )
}
