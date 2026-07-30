'use client'

import { useLoko } from '@/lib/LokoContext'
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
      'Jul 12': 'साउन १२',
      'Jul 28': 'साउन २८',
      'Jul 27': 'साउन २७',
      'Jul 26': 'साउन २६',
      'Jul 25': 'साउन २५',
      'Jul 24': 'साउन २४',
      'Jul 23': 'साउन २३',
      'Jul 22': 'साउन २२',
    }
    return map[date] || date
  }
  return date
}

export function NoticeCard({ notice, index }: { notice: Notice; index: number }) {
  const { lang } = useLoko()
  const label = typeLabels[notice.type] || typeLabels.other
  const title = lang === 'ne' && titleNeMap[notice.title] ? titleNeMap[notice.title] : notice.title

  return (
    <div className="bg-card border-[3px] border-border rounded-none p-5 shadow-[5px_5px_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0_#000] transition-none">
      <div className="flex items-start justify-between gap-3 mb-4">
        <NoticeTypeBadge type={notice.type} label={lang === 'ne' ? label.ne : label.en} />
        {notice.deadline && <DeadlineBadge deadline={notice.deadline} />}
      </div>

      <h3 className="text-h3 font-display font-black text-ink mb-3 leading-tight">
        {title}
      </h3>

      <div className="text-small text-ink-2 mb-3 font-semibold">
        {notice.organization}
      </div>

      <div className="flex items-center gap-3 text-tiny text-ink-3 flex-wrap font-semibold">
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

      <div className="border-t-[3px] border-border mt-4 pt-4 flex items-center justify-between">
        <a 
          href={`/notices/${notice.id}`}
          className="text-small font-semibold text-accent hover:text-accent-hover transition-colors"
        >
          <span className="lang-en">View Details →</span>
          <span className="lang-ne">विवरण हेर्नुहोस् →</span>
        </a>
        <button 
          className="p-2 rounded hover:bg-muted text-ink-3 hover:text-accent transition-colors"
          aria-label="Bookmark"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
        </button>
      </div>
    </div>
  )
}
