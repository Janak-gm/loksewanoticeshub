'use client'

import { useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import type { Notice, Summary } from '@/types'

type Tab = 'en' | 'ne' | 'internal'

interface NoticeDetailProps {
  notice: Notice
  summary?: Summary
}

const typeLabels: Record<string, { en: string; ne: string }> = {
  vacancy: { en: 'Vacancy', ne: 'रिक्ति' },
  result: { en: 'Result', ne: 'नतिजा' },
  admit_card: { en: 'Admit Card', ne: 'प्रवेशपत्र' },
  syllabus_update: { en: 'Syllabus', ne: 'पाठ्यक्रम' },
  syllabus: { en: 'Syllabus', ne: 'पाठ्यक्रम' },
  other: { en: 'Notice', ne: 'सूचना' },
}

export function NoticeDetail({ notice, summary }: NoticeDetailProps) {
  const [tab, setTab] = useState<Tab>('en')
  const [bookmarked, setBookmarked] = useState(false)

  const label = typeLabels[notice.type] || typeLabels.other

  const handleBookmark = () => {
    const saved = JSON.parse(localStorage.getItem('loko-bookmarks') || '[]') as number[]
    if (saved.includes(notice.id)) {
      localStorage.setItem('loko-bookmarks', JSON.stringify(saved.filter((id) => id !== notice.id)))
      setBookmarked(false)
    } else {
      saved.push(notice.id)
      localStorage.setItem('loko-bookmarks', JSON.stringify(saved))
      setBookmarked(true)
    }
  }

  return (
    <div className="card" style={{ maxWidth: 720 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 14,
        }}
      >
        <Badge type={notice.type}>
          <span className="lang-en">{label.en}</span>
          <span className="lang-ne">{label.ne}</span>
        </Badge>
        <button
          className={`bookmark-btn${bookmarked ? ' on' : ''}`}
          aria-label="Bookmark"
          aria-pressed={bookmarked}
          onClick={handleBookmark}
        >
          <svg
            viewBox="0 0 24 24"
            fill={bookmarked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ width: 18, height: 18, display: 'block' }}
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>

      <h1
        style={{
          fontFamily: 'var(--display)',
          fontSize: '1.25rem',
          fontWeight: 700,
          lineHeight: 1.3,
          marginBottom: 12,
          color: 'var(--text)',
        }}
      >
        {notice.title}
      </h1>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 16,
          fontSize: '0.8125rem',
          color: 'var(--text-3)',
          marginBottom: 16,
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }} aria-hidden="true">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span className="lang-en">Published:</span>
          <span className="lang-ne">प्रकाशित:</span>
          {' '}{notice.postedDate || 'N/A'}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }} aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          <span className="lang-en">Deadline:</span>
          <span className="lang-ne">म्याद:</span>
          {' '}{notice.deadline || 'N/A'}
        </span>
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
        <a
          href={notice.pdfExternalUrl || '#'}
          className="btn btn-primary btn-sm"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          target={notice.pdfExternalUrl ? '_blank' : undefined}
          rel={notice.pdfExternalUrl ? 'noopener noreferrer' : undefined}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }} aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          <span className="lang-en">Download PDF</span>
          <span className="lang-ne">PDF डाउनलोड</span>
        </a>
        <a
          href={notice.sourceUrl || '#'}
          className="btn btn-outline btn-sm"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          target={notice.sourceUrl ? '_blank' : undefined}
          rel={notice.sourceUrl ? 'noopener noreferrer' : undefined}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }} aria-hidden="true">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          <span className="lang-en">View Original</span>
          <span className="lang-ne">मूल हेर्नुहोस्</span>
        </a>
      </div>

      {summary && (
        <div style={{ marginTop: 20 }}>
          <div className="tab-group" style={{ marginBottom: 12 }} role="tablist">
            <button className={tab === 'en' ? 'active' : ''} onClick={() => setTab('en')} role="tab" aria-selected={tab === 'en'}>English</button>
            <button className={tab === 'ne' ? 'active' : ''} onClick={() => setTab('ne')} role="tab" aria-selected={tab === 'ne'}>नेपाली</button>
            <button className={tab === 'internal' ? 'active' : ''} onClick={() => setTab('internal')} role="tab" aria-selected={tab === 'internal'}>Internal</button>
          </div>
          <div className="tab-content">
            {tab === 'en' && <div>{summary.aiSummaryEn}</div>}
            {tab === 'ne' && <div>{summary.aiSummaryNp}</div>}
            {tab === 'internal' && <div>{summary.internalSummary}</div>}
          </div>
        </div>
      )}

      <div className="notice-disclaimer">
        <span className="lang-en">Always verify with the official source before applying. This is a summary for reference only.</span>
        <span className="lang-ne">आवेदन गर्नु अघि आधिकारिक स्रोतबाट सधैं पुष्टि गर्नुहोस्। यो सन्दर्भको लागि मात्र सारांश हो।</span>
      </div>
    </div>
  )
}
