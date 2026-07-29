'use client'

import { Badge } from '@/components/ui/Badge'
import type { Notice, Summary } from '@/types'

interface NoticeDetailProps {
  notice: Notice
  summary?: Summary
}

export function NoticeDetail({ notice, summary }: NoticeDetailProps) {
  const [tab, setTab] = 'en' as any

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
        <Badge type={notice.type}>{notice.type === 'vacancy' ? 'Vacancy' : notice.type === 'result' ? 'Result' : 'Admit Card'}</Badge>
        <button className="bookmark-btn" title="Bookmark" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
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

      <h2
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
      </h2>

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
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          Published: {notice.postedDate || 'N/A'}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          Deadline: {notice.deadline || 'N/A'}
        </span>
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
        <a
          href="#"
          className="btn btn-primary btn-sm"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download PDF
        </a>
        <a
          href="#"
          className="btn btn-outline btn-sm"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
          View on psc.gov.np
        </a>
      </div>

      {summary && (
        <div style={{ marginTop: 20 }}>
          <div className="tab-group" style={{ marginBottom: 12 }}>
            <button className="active">English</button>
            <button>नेपाली</button>
            <button>Internal</button>
          </div>
          <div className="tab-content">
            <div>{summary.aiSummaryEn}</div>
          </div>
        </div>
      )}

      <div style={{ marginTop: 20, padding: '12px 14px', background: 'var(--bg-muted)', borderRadius: 'var(--r-md)', fontSize: '0.75rem', color: 'var(--text-3)', lineHeight: 1.5, border: '1px solid var(--border)' }}>
        <span className="lang-en">Always verify with the official source before applying. This is a summary for reference only.</span>
        <span className="lang-ne">आवेदन गर्नु अघि आधिकारिक स्रोतबाट सधैं पुष्टि गर्नुहोस्। यो सन्दर्भको लागि मात्र सारांश हो।</span>
      </div>
    </div>
  )
}
