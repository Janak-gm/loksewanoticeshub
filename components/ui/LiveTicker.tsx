'use client'

const tickerItems = [
  { type: 'v', labelEn: 'Vacancy', labelNe: 'रिक्ति', titleEn: 'Nayak Subba (2082/83)', titleNe: 'नायक सुब्बा (२०८२/८३)' },
  { type: 'r', labelEn: 'Result', labelNe: 'नतिजा', titleEn: 'Police Inspector Written Exam', titleNe: 'प्रहरी निरीक्षक लिखित परीक्षा' },
  { type: 'a', labelEn: 'Admit Card', labelNe: 'प्रवेशपत्र', titleEn: 'Banking Assistant Supervisor', titleNe: 'बैंकिङ सहायक पर्यवेक्षक' },
  { type: 's', labelEn: 'Syllabus', labelNe: 'पाठ्यक्रम', titleEn: 'Officer (1st Class Non-Gazetted)', titleNe: 'शाखा अधिकृत (प्रथम श्रेणी)' },
  { type: 'v', labelEn: 'Vacancy', labelNe: 'रिक्ति', titleEn: 'Staff Nurse (Ministry of Health)', titleNe: 'स्टाफ नर्स (स्वास्थ्य मन्त्रालय)' },
  { type: 'r', labelEn: 'Result', labelNe: 'नतिजा', titleEn: 'APF Inspector Physical Exam', titleNe: 'सशस्त्र प्रहरी निरीक्षक शारीरिक' },
  { type: 'v', labelEn: 'Vacancy', labelNe: 'रिक्ति', titleEn: 'Secondary Teacher (Mathematics)', titleNe: 'माध्यमिक शिक्षक (गणित)' },
  { type: 'a', labelEn: 'Admit Card', labelNe: 'प्रवेशपत्र', titleEn: 'Civil Service (Section Officer)', titleNe: 'निजामती सेवा (शाखा अधिकृत)' },
  { type: 's', labelEn: 'Syllabus', labelNe: 'पाठ्यक्रम', titleEn: 'Police Inspector (2079 Batch)', titleNe: 'प्रहरी निरीक्षक (२०७९ ब्याच)' },
  { type: 'v', labelEn: 'Vacancy', labelNe: 'रिक्ति', titleEn: 'Nayak Subba (2082/83)', titleNe: 'नायक सुब्बा (२०८२/८३)' },
  { type: 'r', labelEn: 'Result', labelNe: 'नतिजा', titleEn: 'Banking Assistant (RBB)', titleNe: 'बैंकिङ सहायक (राष्ट्रिय व्यापार बैंक)' },
  { type: 'v', labelEn: 'Vacancy', labelNe: 'रिक्ति', titleEn: 'Health Inspector (MoHP)', titleNe: 'स्वास्थ्य निरीक्षक (स्वास्थ्य मन्त्रालय)' },
]

export function LiveTicker() {
  const doubled = [...tickerItems, ...tickerItems]

  return (
    <div className="ticker-bar">
      <div className="ticker-live">
        <span className="ticker-live-dot" />
        <span className="lang-en">LIVE</span>
        <span className="lang-ne">प्रत्यक्ष</span>
      </div>
      <div className="ticker-track">
        {doubled.map((item, i) => (
          <span key={i} className="ticker-item">
            <span className={`ticker-dot ${item.type}`} />
            <span className="ticker-label lang-en">{item.labelEn}</span>
            <span className="ticker-label lang-ne">{item.labelNe}</span>
            <span className="ticker-title lang-en">{item.titleEn}</span>
            <span className="ticker-title lang-ne">{item.titleNe}</span>
            <span className="ticker-sep" />
          </span>
        ))}
      </div>
    </div>
  )
}
