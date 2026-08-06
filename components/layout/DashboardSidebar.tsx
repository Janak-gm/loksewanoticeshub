'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const sections = [
  {
    labelEn: 'Personalized',
    labelNe: 'व्यक्तिगत',
    items: [
      { href: '/dashboard/notices', labelEn: 'Notices', labelNe: 'सूचनाहरू' },
      { href: '/dashboard/syllabus', labelEn: 'Syllabus', labelNe: 'पाठ्यक्रम' },
      { href: '/dashboard/bookmarks', labelEn: 'Bookmarks', labelNe: 'बुकमार्क' },
      { href: '/dashboard/preferences', labelEn: 'Modify Preferences', labelNe: 'प्राथमिकताहरू परिवर्तन' },
    ],
  },
  {
    labelEn: 'All',
    labelNe: 'सबै',
    items: [
      { href: '/dashboard/all-notices', labelEn: 'Notices', labelNe: 'सूचनाहरू' },
      { href: '/dashboard/all-syllabus', labelEn: 'Syllabus', labelNe: 'पाठ्यक्रम' },
    ],
  },
  {
    labelEn: 'Study Material',
    labelNe: 'अध्ययन सामग्री',
    items: [
      { href: '/dashboard/study/gorkhapatra', labelEn: 'Gorkhapatra Loksewa Bishes', labelNe: 'गोरखापत्र लोकसेवा विशेष' },
    ],
  },
]

export function DashboardSidebar() {
  const pathname = usePathname()

  return (
    <aside className="dash-sidebar">
      <nav>
        {sections.map((section) => (
          <div key={section.labelEn} className="dash-sidebar-section">
            <div className="dash-sidebar-section-label">
              <span className="lang-en">{section.labelEn}</span>
              <span className="lang-ne">{section.labelNe}</span>
            </div>
            <div className="dash-sidebar-items">
              {section.items.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`dash-sidebar-link${isActive ? ' active' : ''}`}
                  >
                    <span className="lang-en">{item.labelEn}</span>
                    <span className="lang-ne">{item.labelNe}</span>
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  )
}
