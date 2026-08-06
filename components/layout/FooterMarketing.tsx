'use client'

import Link from 'next/link'
import { useLoko } from '@/lib/LokoContext'

export function FooterMarketing() {
  const { lang } = useLoko()

  return (
    <footer className="f-mkt">
      <div className="f-mkt-grid">
        <div className="f-mkt-brand">
          <div className="logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            <span className="lang-en">Loksewa <span className="a">Notice</span> Hub</span>
            <span className="lang-ne">लोकसेवा <span className="a">नोटिस</span> हब</span>
          </div>
          <p>
            <span className="lang-en">Every Nepal government notice — vacancies, results, admit cards, syllabus updates — collected from 30+ sites, summarized in Nepali &amp; English, personalized for the post you&apos;re preparing for.</span>
            <span className="lang-ne">नेपाल सरकारको हरेक सूचना — रिक्ति, नतिजा, प्रवेशपत्र, पाठ्यक्रम अपडेट — ३० भन्दा बढी साइटहरूबाट संकलन, नेपाली र अंग्रेजीमा सारांशित, तपाईंले तयारी गरिरहेको पद अनुसार व्यक्तिगत।</span>
          </p>
          <Link href="/auth/signup" className="btn btn-amber btn-sm">
            <span className="lang-en">Create your free account</span>
            <span className="lang-ne">खाता खोल्नुहोस्</span>
          </Link>
        </div>

        <div className="f-mkt-nav">
          <div className="f-mkt-col">
            <h4><span className="lang-en">Explore</span><span className="lang-ne">अन्वेषण</span></h4>
            <Link href="/"><span className="lang-en">Home</span><span className="lang-ne">गृह</span></Link>
            <Link href="/notices"><span className="lang-en">All Notices</span><span className="lang-ne">सबै सूचनाहरू</span></Link>
            <Link href="/syllabus"><span className="lang-en">Syllabus Library</span><span className="lang-ne">पाठ्यक्रम पुस्तकालय</span></Link>
          </div>

          <div className="f-mkt-col">
            <h4><span className="lang-en">Company</span><span className="lang-ne">कम्पनी</span></h4>
            <Link href="/about"><span className="lang-en">About</span><span className="lang-ne">हाम्रो बारे</span></Link>
            <Link href="/faq"><span className="lang-en">FAQ</span><span className="lang-ne">प्रायः सोधिने प्रश्नहरू</span></Link>
            <Link href="/contact"><span className="lang-en">Contact Us</span><span className="lang-ne">सम्पर्क गर्नुहोस्</span></Link>
          </div>

          <div className="f-mkt-col">
            <h4><span className="lang-en">Legal</span><span className="lang-ne">कानुनी</span></h4>
            <Link href="/privacy"><span className="lang-en">Privacy Policy</span><span className="lang-ne">गोपनीयता नीति</span></Link>
            <Link href="/terms"><span className="lang-en">Terms &amp; Conditions</span><span className="lang-ne">नियम र सर्तहरू</span></Link>
            <Link href="/resources"><span className="lang-en">Resources</span><span className="lang-ne">स्रोतहरू</span></Link>
          </div>
        </div>
      </div>

      <div className="f-mkt-bot">
        <div className="f-mkt-bot-inner">
          <span className="f-mkt-copy">
            <span className="lang-en">&copy; {new Date().getFullYear()} Loksewa Notice Hub &mdash; Not affiliated with the Government of Nepal.</span>
            <span className="lang-ne">&copy; {new Date().getFullYear()} लोकसेवा नोटिस हब &mdash; नेपाल सरकारसँग सम्बद्ध छैन।</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
