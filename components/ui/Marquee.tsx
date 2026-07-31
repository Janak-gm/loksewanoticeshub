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
