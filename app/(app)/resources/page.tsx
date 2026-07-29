'use client'

import { useLoko } from '@/lib/LokoContext'

const sources = [
  { url: 'https://psc.gov.np', nameEn: 'Public Service Commission (Loksewa Aayog)', nameNe: 'लोकसेवा आयोग', descEn: 'Civil service exam notices, vacancies, results, and syllabus for all government administrative posts.', descNe: 'निजामती सेवा परीक्षा सूचनाहरू, रिक्ति, नतिजा, र सबै सरकारी प्रशासनिक पदहरूको पाठ्यक्रम।' },
  { url: 'https://tsc.gov.np', nameEn: 'Teacher Service Commission (Shikshak Sewa Aayog)', nameNe: 'शिक्षक सेवा आयोग', descEn: 'Teaching position vacancies, exam schedules, results, and syllabus for school and college level.', descNe: 'शिक्षण पद रिक्ति, परीक्षा तालिका, नतिजा, र विद्यालय तथा कलेज तहको पाठ्यक्रम।' },
  { url: 'https://nepalpolice.gov.np', nameEn: 'Nepal Police Headquarters', nameNe: 'नेपाल प्रहरी मुख्यालय', descEn: 'Police constable, inspector, and officer recruitment notices, exam results, and admit cards.', descNe: 'प्रहरी कान्स्टेबल, निरीक्षक, र अधिकारी भर्ना सूचनाहरू, परीक्षा नतिजा, र प्रवेशपत्र।' },
  { url: 'https://rbb.gov.np', nameEn: 'Rastriya Banijya Bank', nameNe: 'राष्ट्रिय व्यापार बैंक', descEn: 'Banking officer, assistant, and supervisor vacancies, exam schedules, and results.', descNe: 'बैंकिङ अधिकारी, सहायक, र पर्यवेक्षक रिक्ति, परीक्षा तालिका, र नतिजा।' },
  { url: 'https://mohp.gov.np', nameEn: 'Ministry of Health and Population', nameNe: 'स्वास्थ्य तथा जनसंख्या मन्त्रालय', descEn: 'Health officer, nurse, and technician recruitment notices, exam results, and syllabus.', descNe: 'स्वास्थ्य अधिकारी, नर्स, र प्राविधिक भर्ना सूचनाहरू, परीक्षा नतिजा, र पाठ्यक्रम।' },
  { url: 'https://aphonepal.gov.np', nameEn: 'Armed Police Force HQ', nameNe: 'सशस्त्र प्रहरी बल मुख्यालय', descEn: 'Armed police constable, inspector, and officer recruitment, exam schedules, and results.', descNe: 'सशस्त्र प्रहरी कान्स्टेबल, निरीक्षक, र अधिकारी भर्ना, परीक्षा तालिका, र नतिजा।' },
]

export default function ResourcesPage() {
  const { lang } = useLoko()

  return (
    <div className="container" style={{ paddingTop: 'calc(var(--nav-h) + var(--s-4))', paddingBottom: 'var(--s-16)' }}>
      <div style={{ maxWidth: 720 }}>
        <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '2rem', marginBottom: 8, color: 'var(--text)' }}>
          <span className="lang-en">Official Sources</span>
          <span className="lang-ne">आधिकारिक स्रोतहरू</span>
        </h1>
        <p style={{ color: 'var(--text-2)', lineHeight: 1.7, fontSize: '0.9375rem', marginBottom: 32 }}>
          <span className="lang-en">Loksewa Notice Hub collects notices from these government websites. Click any link to visit the official source directly.</span>
          <span className="lang-ne">लोकसेवा नोटिस हबले यी सरकारी वेबसाइटहरूबाट सूचनाहरू सङ्कलन गर्दछ। आधिकारिक स्रोतमा सिधै जान कुनै पनि लिंकमा क्लिक गर्नुहोस्।</span>
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {sources.map((s, i) => (
            <a
              key={i}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover"
              style={{ display: 'block', textDecoration: 'none', padding: 'var(--s-4) var(--s-5)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                <div style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '0.9375rem', color: 'var(--text)' }}>
                  <span className="lang-en">{s.nameEn}</span>
                  <span className="lang-ne">{s.nameNe}</span>
                </div>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14, color: 'var(--text-3)', flexShrink: 0 }}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-3)', lineHeight: 1.5, fontFamily: 'var(--mono)' }}>
                {s.url.replace('https://', '')}
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-2)', lineHeight: 1.6, marginTop: 6 }}>
                <span className="lang-en">{s.descEn}</span>
                <span className="lang-ne">{s.descNe}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
