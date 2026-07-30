'use client'

import { useLoko } from '@/lib/LokoContext'

export function HeroSection() {
  const { lang } = useLoko()
  return (
    <section className="hero">
      <div className="hero-inner container">
        <div className="hero-grid">
          <div>
            <h1>
              <span className="lang-en">
                Every Nepal government notice.{' '}
                <span className="a">One place.</span> Summarized.
              </span>
              <span className="lang-ne">
                नेपाल सरकारको हरेक सूचना।{' '}
                <span className="a">एकै ठाउँमा।</span> सारांशित।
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

            <div className="hero-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input 
                type="search" 
                placeholder={lang === 'en' ? 'Search notices by post, category, or organization...' : 'पद, श्रेणी वा संस्थाद्वारा सूचना खोज्नुहोस्...'}
                aria-label="Search notices" 
                style={{ border: 'none', background: 'transparent', outline: 'none', fontFamily: 'var(--body)', fontSize: '0.875rem', width: '100%', color: 'var(--text)' }} 
              />
            </div>

            <div className="hero-cta">
              <a href="/notices" className="btn btn-primary btn-lg">
                <span className="lang-en">Browse all notices</span>
                <span className="lang-ne">सबै सूचनाहरू हेर्नुहोस्</span>
              </a>
            </div>

            <div className="hero-strip">
              {[
                { num: '12,458', labelEn: 'Notices', labelNe: 'सूचनाहरू' },
                { num: '385', labelEn: 'Posts', labelNe: 'पदहरू' },
                { num: '30+', labelEn: 'Sources', labelNe: 'स्रोतहरू' },
                { num: 'Daily', labelEn: 'Updates', labelNe: 'अपडेटहरू' },
              ].map((s, i) => (
                <div key={i} className="hero-stat">
                  <span className="num">{s.num}</span>
                  <span className="lbl"><span className="lang-en">{s.labelEn}</span><span className="lang-ne">{s.labelNe}</span></span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="hero-card">
              <div className="hero-card-top">
                <span className="hero-card-label">
                  <span className="lang-en">Latest Notice</span>
                  <span className="lang-ne">नवीनतम सूचना</span>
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
                <span className="org">Loksewa Aayog</span>
                <span className="link">
                  <span className="lang-en">Read summary &rarr;</span>
                  <span className="lang-ne">सारांश पढ्नुहोस् &rarr;</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
