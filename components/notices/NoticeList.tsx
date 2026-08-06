'use client'

import Link from 'next/link'
import { NoticeCard } from './NoticeCard'
import { FilterBar } from './FilterBar'
import type { Notice } from '@/types'

const sampleNotices: Notice[] = [
  { id: 1, title: 'Vacancy Announcement — Nayak Subba (2082/83)', type: 'vacancy', organization: 'Loksewa Aayog (Public Service Commission)', sourceUrl: 'https://psc.gov.np', pdfUrl: '#', postedDate: 'Jul 12', deadline: 'Aug 15', createdAt: new Date().toISOString() },
  { id: 2, title: 'Written Exam Result — Police Inspector (2079 batch)', type: 'result', organization: 'Nepal Police Headquarters', sourceUrl: 'https://nepalpolice.gov.np', pdfUrl: '#', postedDate: 'Jul 28', deadline: '', createdAt: new Date().toISOString() },
  { id: 3, title: 'Admit Card Released — Banking Assistant Supervisor Exam', type: 'admit_card', organization: 'Rastriya Banijya Bank', sourceUrl: 'https://rbb.gov.np', pdfUrl: '#', postedDate: 'Jul 27', deadline: 'Aug 2', createdAt: new Date().toISOString() },
  { id: 4, title: 'Syllabus Update — Officer (1st Class Non-Gazetted)', type: 'syllabus_update', organization: 'Loksewa Aayog', sourceUrl: 'https://psc.gov.np', pdfUrl: '#', postedDate: 'Jul 26', deadline: '', createdAt: new Date().toISOString() },
  { id: 5, title: 'Vacancy — Staff Nurse (2082)', type: 'vacancy', organization: 'Ministry of Health and Population', sourceUrl: 'https://mohp.gov.np', pdfUrl: '#', postedDate: 'Jul 25', deadline: 'Aug 10', createdAt: new Date().toISOString() },
  { id: 6, title: 'Result — Section Officer Promotion List 2081', type: 'result', organization: 'Ministry of Federal Affairs', sourceUrl: 'https://mofa.gov.np', pdfUrl: '#', postedDate: 'Jul 24', deadline: '', createdAt: new Date().toISOString() },
  { id: 7, title: 'Vacancy — Secondary Teacher (Mathematics)', type: 'vacancy', organization: 'Teacher Service Commission', sourceUrl: 'https://tsc.gov.np', pdfUrl: '#', postedDate: 'Jul 23', deadline: 'Aug 5', createdAt: new Date().toISOString() },
  { id: 8, title: 'Admit Card — APF Inspector Practical Exam', type: 'admit_card', organization: 'Armed Police Force HQ', sourceUrl: 'https://apf.gov.np', pdfUrl: '#', postedDate: 'Jul 22', deadline: 'Jul 30', createdAt: new Date().toISOString() },
]

export function NoticeList({ preview }: { preview?: boolean }) {
  const notices = preview ? sampleNotices.slice(0, 4) : sampleNotices

  return (
    <section className="section" id="notices">
      <div className="container">
        <div className="sec-hdr">
          <div>
            <div className="eyebrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
              <span className="lang-en">Today&apos;s notices</span>
              <span className="lang-ne">आजको सूचनाहरू</span>
            </div>
            <h2 className="section-title">
              <span className="lang-en">Browse the latest.</span>
              <span className="lang-ne">नवीनतम हेर्नुहोस्।</span>
            </h2>
            <p className="section-sub">
              <span className="lang-en">No login required. Click any notice for a clear summary in Nepali &amp; English.</span>
              <span className="lang-ne">लगइन आवश्यक छैन। कुनै पनि सूचनामा क्लिक गरेर नेपाली र अंग्रेजीमा स्पष्ट सारांश हेर्नुहोस्।</span>
            </p>
          </div>
          <Link href="/notices" className="btn btn-outline btn-sm">
            <span className="lang-en">View all</span>
            <span className="lang-ne">सबै हेर्नुहोस्</span>
          </Link>
        </div>

        {preview && <FilterBar />}

        <div className="notices-grid">
          {notices.map((notice, i) => (
            <NoticeCard key={notice.id} notice={notice} index={i} />
          ))}
        </div>

        {preview && (
          <div style={{ textAlign: 'center', marginTop: 'var(--s-8)' }}>
            <Link href="/notices" className="btn btn-outline">
              <span className="lang-en">See all 1,200+ notices &rarr;</span>
              <span className="lang-ne">सबै १,२००+ सूचनाहरू हेर्नुहोस् &rarr;</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
