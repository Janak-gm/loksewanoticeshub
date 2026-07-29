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

const titleNeMap: Record<string, string> = {
  'Nayak Subba': 'नायक सुब्बा',
  'Shaqha Adhikrit': 'शाखा अधिकृत',
  'Kharidar': 'खरिदार',
}

const formatDate = (date: string, lang: string) => {
  if (lang === 'ne') {
    const map: Record<string, string> = {
      '2d ago': '२ दिन अघि',
      '3d ago': '३ दिन अघि',
      '1d ago': '१ दिन अघि',
      '4h ago': '४ घण्टा अघि',
      '1 week ago': '१ हप्ता अघि',
      '2 weeks ago': '२ हप्ता अघि',
      '3 days ago': '३ दिन अघि',
      '2 days ago': '२ दिन अघि',
      '1 day ago': '१ दिन अघि',
    }
    return map[date] || date
  }
  return date
}

function getDeadlineStyle(deadline: string): { color: string; label: string } {
  const parsed = Date.parse(deadline)
  if (isNaN(parsed)) return { color: '', label: '' }
  const diffDays = Math.ceil((parsed - Date.now()) / (1000 * 60 * 60 * 24))
  if (diffDays < 3) return { color: 'var(--red)', label: 'Urgent' }
  if (diffDays < 7) return { color: 'var(--amber)', label: '' }
  return { color: 'var(--emerald)', label: '' }
}

export function NoticeCard({ notice, index }: { notice: Notice; index: number }) {
  const { lang } = useLoko()
  const t = typeStyles[notice.type] || 'v'
  const label = typeLabels[notice.type] || { en: 'Notice', ne: 'सूचना' }
  const title = lang === 'ne' && titleNeMap[notice.title] ? titleNeMap[notice.title] : notice.title
  const ds = notice.deadline ? getDeadlineStyle(notice.deadline) : null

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
          <h3>{title}</h3>
          <div className="foot">
            <span className="date">{notice.postedDate ? formatDate(notice.postedDate, lang) : ''}</span>
            {notice.deadline && ds && (
              <span className="deadline-badge" style={{ color: ds.color }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="11" height="11"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span style={{ display: 'inline-block', width: 6, height: 6, borderRadius: '50%', background: ds.color, marginRight: 4 }} />
                {ds.label && <span style={{ marginRight: 4 }}>{ds.label}</span>}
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
