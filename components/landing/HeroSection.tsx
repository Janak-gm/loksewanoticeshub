'use client'

import { useState } from 'react'
import { useLoko } from '@/lib/LokoContext'

export function HeroSection() {
  const { lang } = useLoko()
  const [showFiltered, setShowFiltered] = useState(false)
  return (
    <section className="hero">
      <div className="hero-inner container">
        <div className="hero-grid">
          <div>
            <h1>
              <span className="lang-en">
                <span className="word">Every</span>{' '}
                <span className="word">Nepal</span>{' '}
                <span className="word">government</span><br />
                <span className="word">notice.</span>{' '}
                <span className="word"><span className="a">One</span>{' '}<span className="a">place.</span></span><br />
                <span className="word">Summarized.</span>
              </span>
              <span className="lang-ne">
                <span className="word">नेपाल</span>{' '}
                <span className="word">सरकारको</span>{' '}
                <span className="word">हरेक</span><br />
                <span className="word">सूचना।</span>{' '}
                <span className="word"><span className="a">एकै</span>{' '}<span className="a">ठाउँमा।</span></span><br />
                <span className="word">सारांशित।</span>
              </span>
            </h1>
            <p>
              <span className="lang-en">
                Vacancies, results, admit cards, and syllabus updates — all in one place. Read clear summaries in Nepali &amp; English, and get alerts for the post you&apos;re preparing for.
              </span>
              <span className="lang-ne">
                रिक्ति, नतिजा, प्रवेशपत्र, र पाठ्यक्रम अपडेटहरू — सबै एकै ठाउँमा। नेपाली र अंग्रेजीमा सजिलो सारांश पढ्नुहोस्, र तपाईंले तयारी गरिरहेको पदका सूचनाहरू स्वचालित रूपमा पाउनुहोस्।
              </span>
            </p>
            <div className="hero-cta">
              <a href="/notices" className="btn btn-primary btn-lg">
                <span className="lang-en">Browse all notices</span>
                <span className="lang-ne">सबै सूचनाहरू हेर्नुहोस्</span>
              </a>
              <a href="/auth/signup" className="btn btn-light btn-lg">
                <span className="lang-en">Create free account</span>
                <span className="lang-ne">खाता खोल्नुहोस्</span>
              </a>
            </div>
            <div className="hero-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="search" placeholder="Search notices by post, category, or organization..." aria-label="Search notices" style={{ border: 'none', background: 'transparent', outline: 'none', fontFamily: 'var(--body)', fontSize: '0.875rem', width: '100%', color: 'var(--text)' }} />
            </div>
            <div className="mobile-hero-preview">
              <div className="mobile-hero-preview-header">
                <span className="hcb">Vacancy</span>
              </div>
              <div className="mobile-hero-preview-title">
                <span className="lang-en">Nayak Subba (2082/83)</span>
                <span className="lang-ne">नायक सुब्बा (२०८२/८३)</span>
              </div>
              <div className="mobile-hero-preview-stats">
                <div>
                  <div className="num">385</div>
                  <div className="lbl"><span className="lang-en">Posts</span><span className="lang-ne">पद</span></div>
                </div>
                <div>
                  <div className="num">Aug 15</div>
                  <div className="lbl"><span className="lang-en">Deadline</span><span className="lang-ne">म्याद</span></div>
                </div>
                <div>
                  <div className="num">रू 1,200</div>
                  <div className="lbl"><span className="lang-en">Fee</span><span className="lang-ne">शुल्क</span></div>
                </div>
              </div>
            </div>
            <div className="hero-preview-toggle">
              <button className={showFiltered ? '' : 'active'} onClick={() => setShowFiltered(false)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                <span className="lang-en">All Notices</span><span className="lang-ne">सबै सूचनाहरू</span>
              </button>
              <span className="hero-preview-toggle-sep">
                <span className="lang-en">or</span><span className="lang-ne">वा</span>
              </span>
              <button className={showFiltered ? 'active' : ''} onClick={() => setShowFiltered(true)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
                <span className="lang-en">Filtered for:</span><span className="lang-ne">फिल्टर:</span>
                <strong style={{ color: 'var(--accent)' }}>Nayak Subba</strong>
              </button>
            </div>
            <div className="hero-trust">
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                <span className="lang-en">No login to browse</span>
                <span className="lang-ne">हेर्न लगइन आवश्यक छैन</span>
              </span>
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
                <span className="lang-en">Bilingual NE / EN</span>
                <span className="lang-ne">द्विभाषी NE / EN</span>
              </span>
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>
                <span className="lang-en">Mobile-first</span>
                <span className="lang-ne">मोबाइल-प्रथम</span>
              </span>
            </div>
          </div>

          <div>
            <div className="hero-card">
              <div className="hero-card-top">
                <span className="hero-card-label">
                  <span className="lang-en">Featured &middot; July 29</span>
                  <span className="lang-ne">विशेष &middot; साउन १३</span>
                </span>
                <span className="hero-card-time">
                  <span className="lang-en">Latest vacancy</span>
                  <span className="lang-ne">नयाँ रिक्ति</span>
                </span>
              </div>
              <div>
                <span className="hcb">Vacancy</span>
              </div>
              <div className="hero-card-title" style={{ marginTop: 8 }}>
                <span className="lang-en">Nayak Subba (2082/83)</span>
                <span className="lang-ne">नायक सुब्बा (२०८२/८३)</span>
              </div>
              <div className="hero-card-desc">
                <span className="lang-en">
                  The Public Service Commission has opened the competitive examination for Nayak Subba (third-class non-gazetted officer). Applications must be submitted online.
                </span>
                <span className="lang-ne">
                  लोकसेवा आयोगले नायक सुब्बा (राजपत्र अनंकित तृतीय श्रेणी) को लागि प्रतियोगितात्मक परीक्षा खोलेको छ। अनलाइन आवेदन पेश गर्नुपर्नेछ।
                </span>
              </div>
              <div className="hero-card-stats">
                <div className="hero-card-stat">
                  <div className="num">385</div>
                  <div className="lbl">
                    <span className="lang-en">Posts</span>
                    <span className="lang-ne">पद</span>
                  </div>
                </div>
                <div className="hero-card-stat">
                  <div className="num">Aug 15</div>
                  <div className="lbl">
                    <span className="lang-en">Deadline</span>
                    <span className="lang-ne">म्याद</span>
                  </div>
                </div>
                <div className="hero-card-stat">
                  <div className="num">रू 1,200</div>
                  <div className="lbl">
                    <span className="lang-en">Fee</span>
                    <span className="lang-ne">शुल्क</span>
                  </div>
                </div>
              </div>
              <div className="hero-card-foot">
                <span className="org">Loksewa Aayog (Public Service Commission)</span>
                <span className="link">
                  <span className="lang-en">Read summary &rarr;</span>
                  <span className="lang-ne">सारांश पढ्नुहोस् &rarr;</span>
                </span>
              </div>
            </div>

            <div className="hero-feed">
              {(showFiltered
                ? ([
                    { dot: 'v', textEn: 'Vacancy Announcement — Nayak Subba (2082/83)', textNe: 'पदपूर्ति सूचना — नायक सुब्बा (२०८२/८३)', dateEn: '2d ago', dateNe: '२ दिन अघि' },
                    { dot: 'a', textEn: 'Admit Card — Nayak Subba Written Exam', textNe: 'प्रवेशपत्र — नायक सुब्बा लिखित परीक्षा', dateEn: '1d ago', dateNe: '१ दिन अघि' },
                  ] as const)
                : ([
                    { dot: 'v', textEn: 'Vacancy Announcement — Nayak Subba (2082/83)', textNe: 'पदपूर्ति सूचना — नायक सुब्बा (२०८२/८३)', dateEn: '2d ago', dateNe: '२ दिन अघि' },
                    { dot: 'r', textEn: 'Written Exam Result — Police Inspector (2079 batch)', textNe: 'लेखित परीक्षा नतिजा — प्रहरी निरीक्षक (२०७९ ब्याच)', dateEn: '4h ago', dateNe: '४ घण्टा अघि' },
                    { dot: 'a', textEn: 'Admit Card Released — Banking Assistant Supervisor Exam', textNe: 'प्रवेशपत्र जारी — बैंकिङ सहायक सुपरभाइजर परीक्षा', dateEn: '1d ago', dateNe: '१ दिन अघि' },
                    { dot: 's', textEn: 'Syllabus Update — Officer (1st Class Non-Gazetted)', textNe: 'पाठ्यक्रम अपडेट — अधिकृत (प्रथम श्रेणी)', dateEn: '3d ago', dateNe: '३ दिन अघि' },
                  ] as const)
              ).map((item, i) => (
                <div key={i} className="hero-feed-item">
                  <span className={`hfi-dot ${item.dot}`} />
                  <span className="hfi-text">{lang === 'ne' ? item.textNe : item.textEn}</span>
                  <span className="hfi-date">{lang === 'ne' ? item.dateNe : item.dateEn}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-strip">
          {[
            { num: '1,200+', labelEn: 'Notices collected', labelNe: 'सूचनाहरू सङ्कलित' },
            { num: '30+', labelEn: 'Websites covered', labelNe: 'वेबसाइटहरू समावेश' },
            { num: 'NE / EN', labelEn: 'Bilingual summaries', labelNe: 'द्विभाषी सारांश' },
          ].map((s, i) => (
            <div key={i} className="hero-stat">
              <span className="num">{s.num}</span>
              <span className="lbl"><span className="lang-en">{s.labelEn}</span><span className="lang-ne">{s.labelNe}</span></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
