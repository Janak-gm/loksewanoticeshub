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

export function PreferenceManager({ onClose = () => {} }: { onClose?: () => void }) {
  const { preferences, setPreferences } = useAuth()
  const [selected, setSelected] = useState<UserPreference[]>(preferences)
  const [activeTab, setActiveTab] = useState<'posts' | 'notifications' | 'display'>('posts')
  const [activeCat, setActiveCat] = useState<number | null>(null)

  const togglePost = (catId: number, catName: string, postId: number, postName: string) => {
    setSelected(prev => {
      const exists = prev.some(p => p.postId === postId)
      if (exists) return prev.filter(p => p.postId !== postId)
      return [...prev, { categoryId: catId, categoryName: catName, postId, postName }]
    })
  }

  const isSelected = (postId: number) => selected.some(p => p.postId === postId)

  const handleSave = () => {
    setPreferences(selected)
    onClose()
  }

  return (
    <div className="confirm-overlay">
      <div className="confirm-modal" style={{ maxWidth: 500 }}>
        <div className="confirm-title">
          <span className="lang-en">Settings</span>
          <span className="lang-ne">सेटिङहरू</span>
        </div>

        <div className="flex gap-2 mb-4 border-b border-line">
          <button
            onClick={() => setActiveTab('posts')}
            className={`px-4 py-2 text-small font-medium transition-colors ${activeTab === 'posts' ? 'text-accent border-b-2 border-accent -mb-px' : 'text-ink-2 hover:text-ink'}`}
          >
            <span className="lang-en">Posts</span>
            <span className="lang-ne">पदहरू</span>
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`px-4 py-2 text-small font-medium transition-colors ${activeTab === 'notifications' ? 'text-accent border-b-2 border-accent -mb-px' : 'text-ink-2 hover:text-ink'}`}
          >
            <span className="lang-en">Notifications</span>
            <span className="lang-ne">सूचनाहरू</span>
          </button>
          <button
            onClick={() => setActiveTab('display')}
            className={`px-4 py-2 text-small font-medium transition-colors ${activeTab === 'display' ? 'text-accent border-b-2 border-accent -mb-px' : 'text-ink-2 hover:text-ink'}`}
          >
            <span className="lang-en">Display</span>
            <span className="lang-ne">प्रदर्शन</span>
          </button>
        </div>

        {activeTab === 'posts' && (
          <>
            <p style={{ fontSize: '.875rem', color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 16 }}>
              <span className="lang-en">Select the posts you are preparing for. You can select multiple.</span>
              <span className="lang-ne">तपाईं तयारी गरिरहेको पदहरू चयन गर्नुहोस्। तपाईं धेरै चयन गर्न सक्नुहुन्छ।</span>
            </p>

        <div style={{ display: 'flex', gap: 12, marginBottom: 16, flexWrap: 'wrap' }}>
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
            {categories.find(c => c.id === activeCat)?.posts.map(post => (
              <label
                key={post.id}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px',
                  borderRadius: 'var(--r-md)', cursor: 'pointer',
                  background: isSelected(post.id) ? 'var(--accent-subtle)' : 'transparent',
                  border: `1px solid ${isSelected(post.id) ? 'var(--accent)' : 'var(--border)'}`,
                  transition: 'all .15s var(--ease)',
                }}
              >
                <input
                  type="checkbox"
                  checked={isSelected(post.id)}
                  onChange={() => {
                    const cat = categories.find(c => c.id === activeCat)!
                    togglePost(activeCat, cat.nameEn, post.id, post.nameEn)
                  }}
                  style={{ accentColor: 'var(--accent)' }}
                />
                <span style={{ fontSize: '.875rem', color: 'var(--text)' }}>
                  <span className="lang-en">{post.nameEn}</span>
                  <span className="lang-ne">{post.nameNe}</span>
                </span>
              </label>
            ))}
          </div>
        )}

        {selected.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
            {selected.map(p => (
              <span key={p.postId} className="badge badge-v" style={{ cursor: 'pointer' }} onClick={() => togglePost(p.categoryId, p.categoryName, p.postId, p.postName)}>
                <span className="lang-en">{p.postName}</span>
                <span className="lang-ne">{p.postName}</span> &times;
              </span>
            ))}
          </div>
        )}
          </>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <div className="text-small font-medium text-ink">
                  <span className="lang-en">Email Notifications</span>
                  <span className="lang-ne">इमेल सूचनाहरू</span>
                </div>
                <div className="text-xs text-ink-2">
                  <span className="lang-en">Receive updates via email</span>
                  <span className="lang-ne">इमेल मार्फत अद्यावधिक प्राप्त गर्नुहोस्</span>
                </div>
              </div>
              <input type="checkbox" className="w-4 h-4" style={{ accentColor: 'var(--accent)' }} />
            </div>
            <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <div className="text-small font-medium text-ink">
                  <span className="lang-en">Browser Notifications</span>
                  <span className="lang-ne">ब्राउजर सूचनाहरू</span>
                </div>
                <div className="text-xs text-ink-2">
                  <span className="lang-en">Get instant browser alerts</span>
                  <span className="lang-ne">तुरुन्त ब्राउजर चेतावनी पाउनुहोस्</span>
                </div>
              </div>
              <input type="checkbox" className="w-4 h-4" style={{ accentColor: 'var(--accent)' }} />
            </div>
          </div>
        )}

        {activeTab === 'display' && (
          <div className="space-y-4">
            <div className="p-3 bg-muted rounded-lg">
              <div className="text-small font-medium text-ink mb-2">
                <span className="lang-en">Compact View</span>
                <span className="lang-ne">कम्प्याक्ट दृश्य</span>
              </div>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4" style={{ accentColor: 'var(--accent)' }} />
                <span className="text-xs text-ink-2">
                  <span className="lang-en">Show more notices per page</span>
                  <span className="lang-ne">प्रति पृष्ठ बढी सूचनाहरू देखाउनुहोस्</span>
                </span>
              </label>
            </div>
          </div>
        )}

        <div className="confirm-actions">
          <button className="btn btn-ghost" onClick={onClose}>
            <span className="lang-en">Cancel</span>
            <span className="lang-ne">रद्द</span>
          </button>
          <button className="btn btn-primary" onClick={handleSave}>
            <span className="lang-en">Save</span>
            <span className="lang-ne">सुरक्षित</span>
          </button>
        </div>
      </div>
    </div>
  )
}
