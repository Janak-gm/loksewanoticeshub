'use client'

import { useLoko, useAuth } from '@/lib/LokoContext'

export default function DashNoticesPage() {
  const { preferences } = useAuth()

  const sampleNotices = [
    { title: 'Nayak Subba Vacancy (2082/83)', type: 'Vacancy', org: 'Loksewa Aayog', date: '2d ago', post: 'Nayak Subba' },
    { title: 'Police Inspector Written Result', type: 'Result', org: 'Nepal Police HQ', date: '4h ago', post: 'Police Inspector' },
    { title: 'Banking Assistant Admit Card', type: 'Admit Card', org: 'Rastriya Banijya Bank', date: '1d ago', post: 'Banking Assistant' },
    { title: 'Section Officer Syllabus Update', type: 'Syllabus', org: 'Loksewa Aayog', date: '3d ago', post: 'Section Officer' },
    { title: 'Staff Nurse Vacancy (2082)', type: 'Vacancy', org: 'Ministry of Health', date: '5d ago', post: 'Staff Nurse' },
    { title: 'Kharidar Vacancy (2082/83)', type: 'Vacancy', org: 'Loksewa Aayog', date: '1w ago', post: 'Kharidar' },
  ]

  const prefNames = preferences.map(p => p.postName)
  const filtered = sampleNotices.filter(n => prefNames.includes(n.post))

  const typeStyles: Record<string, string> = { Vacancy: 'v', Result: 'r', 'Admit Card': 'a', Syllabus: 's' }
  const typeLabels: Record<string, { en: string; ne: string }> = {
    Vacancy: { en: 'Vacancy', ne: 'पदपूर्ति' },
    Result: { en: 'Result', ne: 'नतिजा' },
    'Admit Card': { en: 'Admit Card', ne: 'प्रवेश पत्र' },
    Syllabus: { en: 'Syllabus', ne: 'पाठ्यक्रम' },
  }

  return (
    <div>
      <h1 className="section-title" style={{ marginBottom: 4 }}>
        <span className="lang-en">My Notices</span>
        <span className="lang-ne">मेरा सूचनाहरू</span>
      </h1>
      <p className="section-sub" style={{ marginBottom: 24 }}>
        <span className="lang-en">Notices matching your selected posts: <strong>{preferences.map(p => p.postName).join(', ')}</strong></span>
        <span className="lang-ne">तपाईंको चयन गरिएको पदसँग मेल खाने सूचनाहरू: <strong>{preferences.map(p => p.postName).join(', ')}</strong></span>
      </p>
      {filtered.length === 0 ? (
        <div className="empty-state" style={{ marginTop: 32 }}>
          <div className="empty-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </div>
          <h3><span className="lang-en">No matching notices</span><span className="lang-ne">मेल खाने कुनै सूचना छैन</span></h3>
          <p><span className="lang-en">Try modifying your preferences to see notices for other posts.</span><span className="lang-ne">अन्य पदहरूको सूचना हेर्न आफ्नो प्राथमिकताहरू परिवर्तन गर्नुहोस्।</span></p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map((n, i) => (
            <div key={i} className="card card-hover" style={{ cursor: 'default', padding: 'var(--s-3) var(--s-4)' }}>
              <div className="notice-num">
                <div className="body">
                  <div className="row1">
                    <span className={`type ${typeStyles[n.type] || 'v'}`}>
                      <span className="lang-en">{typeLabels[n.type]?.en || n.type}</span>
                      <span className="lang-ne">{typeLabels[n.type]?.ne || n.type}</span>
                    </span>
                    <span className="sep" />
                    <span className="org">{n.org}</span>
                  </div>
                  <h3 style={{ marginBottom: 0 }}>{n.title}</h3>
                  <div className="foot">
                    <span className="date">{n.date}</span>
                    <span className="badge badge-v">{n.post}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
