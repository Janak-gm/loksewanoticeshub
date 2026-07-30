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
  return (
    <div className="container" style={{ paddingTop: 'calc(var(--nav-h) + var(--s-4))', paddingBottom: 'var(--s-16)' }}>
      <div style={{ maxWidth: 800 }}>
        <h1 className="section-title" style={{ marginBottom: 4 }}>
          <span className="lang-en">Official Sources</span>
          <span className="lang-ne">आधिकारिक स्रोतहरू</span>
        </h1>
        <p className="section-sub" style={{ marginBottom: 40 }}>
          <span className="lang-en">We collect notices from these trusted government websites. All data is sourced directly from official portals.</span>
          <span className="lang-ne">हामी यी विश्वसनीय सरकारी वेबसाइटहरूबाट सूचनाहरू सङ्कलन गर्छौं। सबै डाटा सिधै आधिकारिक पोर्टलबाट लिइन्छ।</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sources.map((s, i) => (
            <a
              key={i}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-hover group"
              style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', padding: 'var(--s-4)' }}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="font-semibold text-small text-ink group-hover:text-accent transition-colors">
                  <span className="lang-en">{s.nameEn}</span>
                  <span className="lang-ne">{s.nameNe}</span>
                </div>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-ink-3 group-hover:text-accent flex-shrink-0 transition-colors" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </div>
              <div className="text-xs text-ink-3 font-mono mb-2">
                {s.url.replace('https://', '')}
              </div>
              <div className="text-xs text-ink-2 leading-relaxed">
                <span className="lang-en">{s.descEn}</span>
                <span className="lang-ne">{s.descNe}</span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 p-4 bg-muted border border-line rounded-lg">
          <h2 className="text-small font-semibold text-ink mb-2">
            <span className="lang-en">Data Freshness</span>
            <span className="lang-ne">डाटा ताजापन</span>
          </h2>
          <p className="text-xs text-ink-2 leading-relaxed">
            <span className="lang-en">Our system checks these sources every 3 hours for new notices. All content is attributed to the original source with direct links for verification.</span>
            <span className="lang-ne">हाम्रो प्रणालीले यी स्रोतहरूलाई हरेक ३ घण्टामा नयाँ सूचनाहरूको लागि जाँच गर्दछ। सबै सामग्री प्रमाणिकरणको लागि प्रत्यक्ष लिङ्कहरूसहित मूल स्रोतमा श्रेय दिइन्छ।</span>
          </p>
        </div>
      </div>
    </div>
  )
}
