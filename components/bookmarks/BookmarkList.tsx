import { NoticeCard } from '@/components/notices/NoticeCard'
import type { Notice } from '@/types'

interface BookmarkListProps {
  bookmarks: any[]
}

export function BookmarkList({ bookmarks }: BookmarkListProps) {
  const sampleNotices: Notice[] = [
    {
      id: 1,
      title: 'Nayak Subba Vacancy — 2081/82',
      type: 'vacancy',
      organization: 'PSC Nepal',
      sourceUrl: '#',
      postedDate: '3 days ago',
      createdAt: new Date().toISOString(),
    },
    {
      id: 2,
      title: 'Written Exam — Shaqha Adhikrit',
      type: 'result',
      organization: 'Loksewa Aayog',
      sourceUrl: '#',
      postedDate: '1 week ago',
      createdAt: new Date().toISOString(),
    },
  ]

  return (
    <div>
      <h2
        style={{
          fontFamily: 'var(--display)',
          fontWeight: 700,
          fontSize: '1.5rem',
          marginBottom: 4,
          color: 'var(--text)',
        }}
      >
        Your Bookmarks
      </h2>
      <p
        style={{
          fontSize: '0.875rem',
          color: 'var(--text-muted)',
          marginBottom: 24,
        }}
      >
        {sampleNotices.length} saved item{sampleNotices.length !== 1 ? 's' : ''}
      </p>
      <div className="grid-2">
        {sampleNotices.map((n, i) => (
          <NoticeCard key={n.id} notice={n} index={i} />
        ))}
      </div>
    </div>
  )
}
