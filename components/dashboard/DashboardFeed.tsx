'use client'

import { Bilingual } from '@/components/ui/Bilingual'
import { NoticeCard } from '@/components/notices/NoticeCard'
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton'
import type { Notice } from '@/types'

interface DashboardFeedProps {
  userId: number
}

export function DashboardFeed({ userId }: DashboardFeedProps) {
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
    {
      id: 3,
      title: 'Admit Card — Nayak Subba',
      type: 'admit_card',
      organization: 'PSC Nepal',
      sourceUrl: '#',
      postedDate: '2 days ago',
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
        <Bilingual en="Your Feed" ne="तपाईंको फिड" />
      </h2>
      <p
        style={{
          fontSize: '0.875rem',
          color: 'var(--text-3)',
          marginBottom: 24,
        }}
      >
        <Bilingual en="Notices matching your selected posts" ne="तपाईंले चयन गरेको पदसँग मेल खाने सूचनाहरू" />
      </p>
      <div className="grid-2">
        {sampleNotices.map((n, i) => (
          <NoticeCard key={n.id} notice={n} index={i} />
        ))}
      </div>
    </div>
  )
}
