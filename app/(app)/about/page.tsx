'use client'

import { useLoko } from '@/lib/LokoContext'

export default function AboutPage() {
  const { lang } = useLoko()

  return (
    <div className="container" style={{ paddingTop: 'calc(var(--nav-h) + var(--s-4))', paddingBottom: 'var(--s-16)' }}>
      <div className="prose" style={{ maxWidth: 640 }}>
        <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '2rem', marginBottom: 8, color: 'var(--text)' }}>
          <span className="lang-en">About Loksewa Notice Hub</span>
          <span className="lang-ne">लोकसेवा नोटिस हबको बारेमा</span>
        </h1>

        <section style={{ marginBottom: 28 }}>
          <p style={{ color: 'var(--text-2)', lineHeight: 1.7, fontSize: '0.9375rem', marginBottom: 16 }}>
            <span className="lang-en">Every year, hundreds of thousands of Nepali citizens prepare for Loksewa (Public Service Commission) exams. Official notices&mdash;job vacancies, exam results, admit cards, syllabus updates&mdash;are published across dozens of different government websites with no single place to track them.</span>
            <span className="lang-ne">प्रत्येक वर्ष, लाखौं नेपाली नागरिकहरू लोकसेवा आयोगको परीक्षाको तयारी गर्छन्। आधिकारिक सूचनाहरू&mdash;रिक्ति, परीक्षा नतिजा, प्रवेशपत्र, पाठ्यक्रम अपडेट&mdash;दर्जनौं विभिन्न सरकारी वेबसाइटहरूमा प्रकाशित हुन्छन् तर तिनलाई ट्र्याक गर्ने एउटै ठाउँ छैन।</span>
          </p>
          <p style={{ color: 'var(--text-2)', lineHeight: 1.7, fontSize: '0.9375rem' }}>
            <span className="lang-en">Loksewa Notice Hub solves this by collecting all notices into one place, summarizing them in both Nepali and English, and letting users personalize their feed by category and post.</span>
            <span className="lang-ne">लोकसेवा नोटिस हबले सबै सूचनाहरू एकै ठाउँमा ल्याएर, नेपाली र अंग्रेजी दुवैमा सारांशित गरेर, र प्रयोगकर्ताहरूलाई श्रेणी र पद अनुसार आफ्नो फिड व्यक्तिगत बनाउन दिएर यो समस्या समाधान गर्दछ।</span>
          </p>
        </section>

        <section style={{ marginBottom: 28 }}>
          <h2 style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '1.25rem', marginBottom: 8, color: 'var(--text)' }}>
            <span className="lang-en">Our Mission</span>
            <span className="lang-ne">हाम्रो उद्देश्य</span>
          </h2>
          <p style={{ color: 'var(--text-2)', lineHeight: 1.7, fontSize: '0.9375rem' }}>
            <span className="lang-en">To make Loksewa exam preparation easier by ensuring no one misses a deadline because they didn&apos;t check the right website on the right day.</span>
            <span className="lang-ne">लोकसेवा परीक्षाको तयारीलाई सजिलो बनाउनु, ताकि कसैले पनि सही वेबसाइट नहेरेको कारणले म्याद नगुमाओस्।</span>
          </p>
        </section>

        <section>
          <h2 style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '1.25rem', marginBottom: 8, color: 'var(--text)' }}>
            <span className="lang-en">Open Source</span>
            <span className="lang-ne">खुला स्रोत</span>
          </h2>
          <p style={{ color: 'var(--text-2)', lineHeight: 1.7, fontSize: '0.9375rem' }}>
            <span className="lang-en">This project is open source. Contributions, feedback, and ideas are always welcome.</span>
            <span className="lang-ne">यो परियोजना खुला स्रोत हो। योगदान, प्रतिक्रिया, र विचारहरू सधैं स्वागत छन्।</span>
          </p>
        </section>
      </div>
    </div>
  )
}
