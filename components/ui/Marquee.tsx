'use client'

interface MarqueeItem {
  text: string
  type?: 'v' | 'r' | 'a' | 's'
}

const items: MarqueeItem[] = [
  { text: 'Nayak Subba', type: 'v' },
  { text: 'Police Inspector Result', type: 'r' },
  { text: 'Banking Assistant Supervisor', type: 'a' },
  { text: 'Staff Nurse Vacancy', type: 'v' },
  { text: 'Secondary Teacher', type: 'v' },
  { text: 'APF Inspector Practical Exam', type: 'a' },
  { text: 'Section Officer Promotion', type: 'r' },
  { text: 'Kharidar Vacancy', type: 'v' },
  { text: 'Naib Subba Recruitment', type: 'v' },
  { text: 'Computer Operator Exam', type: 'a' },
  { text: 'Accountant', type: 'v' },
  { text: 'Pharmacist License Renewal', type: 's' },
  { text: 'Health Assistant Result', type: 'r' },
  { text: 'Forest Guard Selection', type: 'v' },
  { text: 'Revenue Inspector Exam', type: 'a' },
  { text: 'Civil Engineer', type: 'v' },
  { text: 'Electrical Engineer Vacancy', type: 'v' },
  { text: 'Surveyor', type: 'v' },
  { text: 'Loksewa Aayog', type: 'v' },
  { text: 'Nepal Police Headquarters', type: 'r' },
  { text: 'Rastriya Banijya Bank', type: 'a' },
  { text: 'Teacher Service Commission', type: 'v' },
  { text: 'Armed Police Force', type: 'a' },
  { text: 'Ministry of Health', type: 'v' },
  { text: 'Nepal Rastra Bank', type: 'v' },
  { text: 'Nepal Electricity Authority', type: 'a' },
  { text: 'Nepal Medical Council', type: 's' },
]

const typeColors: Record<string, string> = {
  v: 'var(--neo-green)',
  r: 'var(--amber)',
  a: 'var(--accent)',
  s: 'var(--red)',
}

export function Marquee() {
  const doubled = [...items, ...items]

  return (
    <div className="neo-marquee" aria-hidden="true">
      <div className="neo-marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="neo-marquee-item">
            <span
              className="neo-marquee-dot"
              style={{ background: typeColors[item.type || 'v'] }}
            />
            {item.text}
          </span>
        ))}
      </div>
    </div>
  )
}
