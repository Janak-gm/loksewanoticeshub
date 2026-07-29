'use client'

import { useLoko } from '@/lib/LokoContext'
import type { Notice } from '@/types'

const typeStyles: Record<string, string> = {
  vacancy: 'v',
  result: 'r',
  admit_card: 'a',
  syllabus_update: 's',
  syllabus: 's',
  other: 'v',
}

const typeLabels: Record<string, { en: string; ne: string }> = {
  vacancy: { en: 'Vacancy', ne: 'रिक्ति' },
  result: { en: 'Result', ne: 'नतिजा' },
  admit_card: { en: 'Admit Card', ne: 'प्रवेशपत्र' },
  syllabus_update: { en: 'Syllabus', ne: 'पाठ्यक्रम' },
  syllabus: { en: 'Syllabus', ne: 'पाठ्यक्रम' },
  other: { en: 'Notice', ne: 'सूचना' },
}

export function NoticeCard({ notice, index }: { notice: Notice; index: number }) {
  const { lang } = useLoko()
  const t = typeStyles[notice.type] || 'v'
  const label = typeLabels[notice.type] || { en: 'Notice', ne: 'सूचना' }

  return (
    <div className="card card-hover">
      <div className="notice-num">
        <span className="num">{String(index + 1).padStart(2, '0')}</span>
        <div className="body">
          <div className="row1">
            <span className={`type ${t}`}>{lang === 'ne' ? label.ne : label.en}</span>
            <span className="sep" />
            <span className="org">{notice.organization}</span>
          </div>
          <h3>{notice.title}</h3>
          <div className="foot">
            <span className="date">{notice.postedDate}</span>
            {notice.deadline && (
              <span className="deadline-badge">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="11" height="11"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                {notice.deadline}
              </span>
            )}
            <a href={notice.sourceUrl} target="_blank" rel="noopener noreferrer" className="source-link">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="11" height="11"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              Source
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
