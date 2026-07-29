'use client'

interface MarqueeItem {
  text: string
  type?: 'v' | 'r' | 'a' | 's'
}

const items: MarqueeItem[] = [
  { text: 'Nayak Subba (2082/83)', type: 'v' },
  { text: 'Police Inspector Result', type: 'r' },
  { text: 'Banking Assistant Supervisor', type: 'a' },
  { text: 'Staff Nurse Vacancy', type: 'v' },
  { text: 'Secondary Teacher (Mathematics)', type: 'v' },
  { text: 'APF Inspector Practical Exam', type: 'a' },
  { text: 'Section Officer Promotion', type: 'r' },
  { text: 'Officer (1st Class Non-Gazetted)', type: 's' },
  { text: 'Loksewa Aayog', type: 'v' },
  { text: 'Nepal Police Headquarters', type: 'r' },
  { text: 'Rastriya Banijya Bank', type: 'a' },
  { text: 'Teacher Service Commission', type: 'v' },
  { text: 'Armed Police Force HQ', type: 'a' },
  { text: 'Ministry of Health', type: 'v' },
]

export function Marquee() {
  const doubled = [...items, ...items]

  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="marquee-item">
            <span className={`marquee-dot ${item.type}`} />
            {item.text}
          </span>
        ))}
      </div>
    </div>
  )
}
