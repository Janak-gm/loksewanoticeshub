'use client'

import { useLoko, useAuth } from '@/lib/LokoContext'
import type { Notice } from '@/types'
import { DeadlineBadge } from '@/components/ui/DeadlineBadge'
import { NoticeTypeBadge } from '@/components/ui/NoticeTypeBadge'

const typeLabels: Record<string, { en: string; ne: string }> = {
  vacancy: { en: 'Vacancy', ne: 'रिक्ति' },
  result: { en: 'Result', ne: 'नतिजा' },
  admit_card: { en: 'Admit Card', ne: 'प्रवेशपत्र' },
  syllabus_update: { en: 'Syllabus', ne: 'पाठ्यक्रम' },
  syllabus: { en: 'Syllabus', ne: 'पाठ्यक्रम' },
  other: { en: 'Notice', ne: 'सूचना' },
}

const titleNeMap: Record<string, string> = {
  'Vacancy Announcement — Nayak Subba (2082/83)': 'पदपूर्ति सूचना — नायक सुब्बा (२०८२/८३)',
  'Written Exam Result — Police Inspector (2079 batch)': 'लेखित परीक्षा नतिजा — प्रहरी निरीक्षक (२०७९ ब्याच)',
  'Admit Card Released — Banking Assistant Supervisor Exam': 'प्रवेशपत्र जारी — बैंकिङ सहायक सुपरभाइजर परीक्षा',
}

const formatDate = (date: string, lang: string) => {
  if (lang === 'ne') {
    const map: Record<string, string> = {
      'Jul 12': 'साउन १२', 'Jul 28': 'साउन २८', 'Jul 27': 'साउन २७',
      'Jul 26': 'साउन २६', 'Jul 25': 'साउन २५', 'Jul 24': 'साउन २४',
      'Jul 23': 'साउन २३', 'Jul 22': 'साउन २२',
    }
    return map[date] || date
  }
  return date
}

export function NoticeCard({ notice }: { notice: Notice; index?: number }) {
  const { lang } = useLoko()
  const { user } = useAuth()
  const label = typeLabels[notice.type] || typeLabels.other
  const title = lang === 'ne' && titleNeMap[notice.title] ? titleNeMap[notice.title] : notice.title

  const handleBookmark = () => {
    const saved = JSON.parse(localStorage.getItem('loko-bookmarks') || '[]') as number[]
    if (!saved.includes(notice.id)) {
      saved.push(notice.id)
      localStorage.setItem('loko-bookmarks', JSON.stringify(saved))
    }
  }

  return (
    <div className="neo-notice-card">
      <div className="neo-notice-body">
        <div className="neo-notice-top">
          <NoticeTypeBadge type={notice.type} label={lang === 'ne' ? label.ne : label.en} />
          {notice.deadline && <DeadlineBadge deadline={notice.deadline} />}
        </div>
        <h3 className="neo-notice-title">{title}</h3>
        <div className="neo-notice-org">{notice.organization}</div>
        <div className="neo-notice-meta">
          <span>
            <span className="lang-en">Posted:</span>
            <span className="lang-ne">प्रकाशित:</span>
            {' '}{notice.postedDate ? formatDate(notice.postedDate, lang) : ''}
          </span>
          {notice.deadline && (
            <>
              <span>•</span>
              <span>
                <span className="lang-en">Deadline:</span>
                <span className="lang-ne">म्याद:</span>
                {' '}{notice.deadline}
              </span>
            </>
          )}
        </div>
        <div className="neo-notice-foot">
          <a href={`/notices/${notice.id}`} className="neo-notice-link">
            <span className="lang-en">View Details →</span>
            <span className="lang-ne">विवरण हेर्नुहोस् →</span>
          </a>
          {user && (
            <button className="neo-notice-bookmark" aria-label="Bookmark" onClick={handleBookmark}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
