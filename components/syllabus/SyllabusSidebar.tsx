'use client'

interface SyllabusSidebarProps {
  selectedCategory: number | null
  selectedPost: number | null
  onChange: (category: number | null, post: number | null) => void
}

const categories = [
  { id: 1, nameEn: 'Civil Service', nameNe: 'निजामती सेवा' },
  { id: 2, nameEn: 'Banking', nameNe: 'बैंकिङ' },
  { id: 3, nameEn: 'Police', nameNe: 'प्रहरी' },
]

export function SyllabusSidebar({ selectedCategory, selectedPost, onChange }: SyllabusSidebarProps) {
  return (
    <div
      className="card"
      style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
    >
      <div className="filter-group">
        <label htmlFor="syllabus-category">
          <span className="lang-en">Category</span>
          <span className="lang-ne">श्रेणी</span>
        </label>
        <select
          id="syllabus-category"
          className="filter-select"
          value={selectedCategory?.toString() || ''}
          onChange={(e) => {
            const val = e.target.value ? Number(e.target.value) : null
            onChange(val, null)
          }}
        >
          <option value="">
            <span className="lang-en">All Categories</span>
            <span className="lang-ne">सबै श्रेणीहरू</span>
          </option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nameEn}
            </option>
          ))}
        </select>
      </div>
      <div className="filter-group">
        <label htmlFor="syllabus-post">
          <span className="lang-en">Post</span>
          <span className="lang-ne">पद</span>
        </label>
        <select
          id="syllabus-post"
          className="filter-select"
          value={selectedPost?.toString() || ''}
          onChange={(e) => onChange(selectedCategory, e.target.value ? Number(e.target.value) : null)}
          disabled={!selectedCategory}
        >
          <option value="">
            <span className="lang-en">All Posts</span>
            <span className="lang-ne">सबै पदहरू</span>
          </option>
        </select>
      </div>
    </div>
  )
}
