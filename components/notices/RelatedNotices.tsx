import { NoticeCard } from './NoticeCard'
import type { Notice } from '@/types'

interface RelatedNoticesProps {
  noticeId: number
  categoryId: number
  postId?: number
}

export function RelatedNotices({ noticeId, categoryId, postId }: RelatedNoticesProps) {
  const sampleNotices: Notice[] = [
    {
      id: 101,
      title: 'Nayak Subba Vacancy — 2081/82',
      type: 'vacancy',
      organization: 'PSC Nepal',
      sourceUrl: '#',
      postedDate: '3 days ago',
      createdAt: new Date().toISOString(),
    },
    {
      id: 102,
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
      <h3
        style={{
          fontFamily: 'var(--display)',
          fontWeight: 600,
          fontSize: '1.0625rem',
          marginBottom: 16,
          color: 'var(--text)',
        }}
      >
        Related Notices
      </h3>
      <div className="grid-2">
        {sampleNotices.map((n) => (
          <NoticeCard key={n.id} notice={n} index={0} />
        ))}
      </div>
    </div>
  )
}
