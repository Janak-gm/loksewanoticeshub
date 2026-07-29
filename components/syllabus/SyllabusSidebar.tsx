'use client'

interface SyllabusSidebarProps {
  selectedCategory: number | null
  selectedPost: number | null
  onChange: (category: number | null, post: number | null) => void
}

const categories = [
  { id: 1, name: 'Civil Service' },
  { id: 2, name: 'Banking' },
  { id: 3, name: 'Police' },
]

export function SyllabusSidebar({ selectedCategory, selectedPost, onChange }: SyllabusSidebarProps) {
  return (
    <div
      className="card"
      style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
    >
      <div className="filter-group">
        <label>Category</label>
        <select
          className="filter-select"
          value={selectedCategory?.toString() || ''}
          onChange={(e) => {
            const val = e.target.value ? Number(e.target.value) : null
            onChange(val, null)
          }}
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div className="filter-group">
        <label>Post</label>
        <select
          className="filter-select"
          value={selectedPost?.toString() || ''}
          onChange={(e) => onChange(selectedCategory, e.target.value ? Number(e.target.value) : null)}
          disabled={!selectedCategory}
        >
          <option value="">All Posts</option>
        </select>
      </div>
    </div>
  )
}
