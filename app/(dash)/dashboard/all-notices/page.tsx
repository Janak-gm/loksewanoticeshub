'use client'

import { useState } from 'react'

const allNotices = [
  { id: 1, title: 'Vacancy Announcement — Nayak Subba (2082/83)', type: 'vacancy', org: 'Loksewa Aayog (Public Service Commission)', date: 'Jul 12', deadline: 'Aug 15' },
  { id: 2, title: 'Written Exam Result — Police Inspector (2079 batch)', type: 'result', org: 'Nepal Police Headquarters', date: 'Jul 28', deadline: '' },
  { id: 3, title: 'Admit Card Released — Banking Assistant Supervisor Exam', type: 'admit_card', org: 'Rastriya Banijya Bank', date: 'Jul 27', deadline: 'Aug 2' },
  { id: 4, title: 'Syllabus Update — Officer (1st Class Non-Gazetted)', type: 'syllabus_update', org: 'Loksewa Aayog', date: 'Jul 26', deadline: '' },
  { id: 5, title: 'Vacancy — Staff Nurse (2082)', type: 'vacancy', org: 'Ministry of Health and Population', date: 'Jul 25', deadline: 'Aug 10' },
  { id: 6, title: 'Vacancy — Secondary Teacher (Mathematics)', type: 'vacancy', org: 'Teacher Service Commission', date: 'Jul 23', deadline: 'Aug 5' },
  { id: 7, title: 'Result — Banking Officer Written Exam', type: 'result', org: 'Nepal Rastra Bank', date: 'Jul 22', deadline: '' },
  { id: 8, title: 'Admit Card — Section Officer Exam', type: 'admit_card', org: 'Loksewa Aayog', date: 'Jul 21', deadline: 'Jul 30' },
  { id: 9, title: 'Vacancy — Health Assistant', type: 'vacancy', org: 'Ministry of Health', date: 'Jul 20', deadline: 'Aug 1' },
  { id: 10, title: 'Syllabus Update — Nayak Subba', type: 'syllabus_update', org: 'Loksewa Aayog', date: 'Jul 19', deadline: '' },
  { id: 11, title: 'Vacancy — Armed Police Constable', type: 'vacancy', org: 'Armed Police Force HQ', date: 'Jul 18', deadline: 'Aug 15' },
  { id: 12, title: 'Result — Assistant Officer Exam', type: 'result', org: 'Rastriya Banijya Bank', date: 'Jul 17', deadline: '' },
]

const typeStyles: Record<string, string> = { vacancy: 'v', result: 'r', admit_card: 'a', syllabus_update: 's' }
const typeLabels: Record<string, { en: string; ne: string }> = {
  vacancy: { en: 'Vacancy', ne: 'पदपूर्ति' },
  result: { en: 'Result', ne: 'नतिजा' },
  admit_card: { en: 'Admit Card', ne: 'प्रवेश पत्र' },
  syllabus_update: { en: 'Syllabus', ne: 'पाठ्यक्रम' },
}
const categories: { key: string; en: string; ne: string }[] = [
  { key: 'All', en: 'All', ne: 'सबै' },
  { key: 'Vacancy', en: 'Vacancy', ne: 'पदपूर्ति' },
  { key: 'Result', en: 'Result', ne: 'नतिजा' },
  { key: 'Admit Card', en: 'Admit Card', ne: 'प्रवेश पत्र' },
  { key: 'Syllabus', en: 'Syllabus', ne: 'पाठ्यक्रम' },
]

export default function DashAllNoticesPage() {
  const [search, setSearch] = useState('')
  const [activeCat, setActiveCat] = useState('All')

  const filtered = allNotices.filter(n => {
    const matchType = activeCat === 'All' || typeLabels[n.type]?.en === activeCat
    const matchSearch = !search || n.title.toLowerCase().includes(search.toLowerCase()) || n.org.toLowerCase().includes(search.toLowerCase())
    return matchType && matchSearch
  })

  return (
    <div>
      <h1 className="section-title" style={{ marginBottom: 4 }}>
        <span className="lang-en">All Notices</span>
        <span className="lang-ne">सबै सूचनाहरू</span>
      </h1>
      <p className="section-sub" style={{ marginBottom: 24 }}>
        <span className="lang-en">Browse, filter, and search all government notices in one place.</span>
        <span className="lang-ne">सबै सरकारी सूचनाहरू एकै ठाउँमा हेर्नुहोस्, फिल्टर गर्नुहोस् र खोज्नुहोस्।</span>
      </p>

      <div className="pills" style={{ marginBottom: 16 }}>
        {categories.map(cat => (
          <button key={cat.key} className={`pill${activeCat === cat.key ? ' active' : ''}`} onClick={() => setActiveCat(cat.key)}>
            <span className="lang-en">{cat.en}</span>
            <span className="lang-ne">{cat.ne}</span>
          </button>
        ))}
      </div>

      <div style={{ position: 'relative', marginBottom: 16 }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 16, height: 16, color: 'var(--text-3)', pointerEvents: 'none' }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <input
          className="input-field"
          type="search"
          placeholder="Search notices..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ paddingLeft: 36 }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {filtered.map((n) => (
          <div key={n.id} className="card card-hover" style={{ cursor: 'default', padding: 'var(--s-3) var(--s-4)' }}>
            <div className="notice-num">
              <div className="body">
                <div className="row1">
                  <span className={`type ${typeStyles[n.type] || 'v'}`}>
                    <span className="lang-en">{typeLabels[n.type]?.en || 'Vacancy'}</span>
                    <span className="lang-ne">{typeLabels[n.type]?.ne || 'पदपूर्ति'}</span>
                  </span>
                  <span className="sep" />
                  <span className="org">{n.org}</span>
                </div>
                <h3 style={{ marginBottom: 0 }}>{n.title}</h3>
                <div className="foot">
                  <span className="date">{n.date}</span>
                  {n.deadline && <span className="deadline-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="11" height="11"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>{n.deadline}</span>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="empty-state" style={{ marginTop: 32 }}>
          <div className="empty-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div>
          <h3><span className="lang-en">No notices found</span><span className="lang-ne">कुनै सूचना फेला परेन</span></h3>
          <p><span className="lang-en">Try a different search or filter.</span><span className="lang-ne">फरक खोजी वा फिल्टर प्रयोग गर्नुहोस्।</span></p>
        </div>
      )}
    </div>
  )
}
