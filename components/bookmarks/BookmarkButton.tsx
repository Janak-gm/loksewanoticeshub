'use client'

interface BookmarkButtonProps {
  isBookmarked: boolean
  onToggle: () => void
  itemType: 'notice' | 'syllabus'
  itemId: number
}

export function BookmarkButton({ isBookmarked, onToggle, itemType, itemId }: BookmarkButtonProps) {
  return (
    <button
      className={`bookmark-btn ${isBookmarked ? 'on' : ''}`}
      onClick={onToggle}
      title={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
      style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
      aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
    >
      <svg
        viewBox="0 0 24 24"
        fill={isBookmarked ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: 18, height: 18, display: 'block' }}
      >
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
    </button>
  )
}
