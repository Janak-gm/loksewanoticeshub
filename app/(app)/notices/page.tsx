import type { Metadata } from 'next'
import { NoticeList } from '@/components/notices/NoticeList'
import { FilterBar } from '@/components/notices/FilterBar'

export const metadata: Metadata = {
  title: 'All Notices',
  description: 'Browse, filter, and search all government job notices, exam results, admit cards, and syllabus updates from 30+ Nepali government websites in one place.',
  openGraph: {
    title: 'All Notices | Loksewa Notice Hub',
    description: 'Browse, filter, and search all government notices from 30+ Nepali government websites.',
    type: 'website',
  },
}

export default function NoticesPage() {
  return (
    <div className="container" style={{ paddingTop: 'calc(var(--nav-h) + var(--s-4))', paddingBottom: 'var(--s-10)' }}>
      <h1 className="section-title" style={{ marginBottom: 4 }}>
        <span className="lang-en">All Notices</span>
        <span className="lang-ne">सबै सूचनाहरू</span>
      </h1>
      <p className="section-sub">
        <span className="lang-en">Browse, filter, and search all government notices in one place.</span>
        <span className="lang-ne">सबै सरकारी सूचनाहरू एकै ठाउँमा हेर्नुहोस्, फिल्टर गर्नुहोस् र खोज्नुहोस्।</span>
      </p>
      <FilterBar />
      <NoticeList />
    </div>
  )
}
