'use client'

import { useState } from 'react'
import type { Summary } from '@/types'

interface NoticeSummaryProps {
  summaries: {
    aiSummaryEn: string
    aiSummaryNp: string
    internalSummary: string
  }
}

export function NoticeSummary({ summaries }: NoticeSummaryProps) {
  const [activeTab, setActiveTab] = useState<'en' | 'ne' | 'in'>('en')

  const tabs = [
    { id: 'en', label: 'English' },
    { id: 'ne', label: 'नेपाली' },
    { id: 'in', label: 'Internal' },
  ] as const

  const content: Record<string, string> = {
    en: summaries.aiSummaryEn,
    ne: summaries.aiSummaryNp,
    in: summaries.internalSummary,
  }

  return (
    <div>
      <div className="tab-group" style={{ marginBottom: 12 }}>
        {tabs.map((t) => (
          <button
            key={t.id}
            className={activeTab === t.id ? 'active' : ''}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="tab-content">
        {activeTab === 'in' ? (
          <pre
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8125rem',
              lineHeight: 1.6,
              margin: 0,
              color: 'var(--text-secondary)',
            }}
          >
            {content[activeTab]}
          </pre>
        ) : (
          <div>{content[activeTab]}</div>
        )}
      </div>
    </div>
  )
}
