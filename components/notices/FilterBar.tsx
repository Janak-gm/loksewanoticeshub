'use client'

const categories = [
  { id: 'all', labelEn: 'All', labelNe: 'सबै', count: 12 },
  { id: 'civil', labelEn: 'Civil Service', labelNe: 'निजामती सेवा', count: 4 },
  { id: 'banking', labelEn: 'Banking', labelNe: 'बैंकिङ', count: 1 },
  { id: 'police', labelEn: 'Police', labelNe: 'प्रहरी', count: 1 },
  { id: 'armed', labelEn: 'Armed Police', labelNe: 'सशस्त्र प्रहरी', count: 1 },
  { id: 'education', labelEn: 'Education', labelNe: 'शिक्षा', count: 1 },
  { id: 'health', labelEn: 'Health', labelNe: 'स्वास्थ्य', count: 1 },
  { id: 'judiciary', labelEn: 'Judiciary', labelNe: 'न्यायपालिका', count: 1 },
  { id: 'corporation', labelEn: 'Public Corp.', labelNe: 'सार्वजनिक निगम', count: 1 },
  { id: 'university', labelEn: 'University', labelNe: 'विश्वविद्यालय', count: 1 },
]

export function FilterBar() {
  return (
    <div className="pills">
      {categories.map((cat) => (
        <button key={cat.id} className={`pill ${cat.id === 'all' ? 'active' : ''}`}>
          <span><span className="lang-en">{cat.labelEn}</span><span className="lang-ne">{cat.labelNe}</span></span>
          <span className="count">{cat.count}</span>
        </button>
      ))}
    </div>
  )
}
