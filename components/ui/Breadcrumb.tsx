import Link from 'next/link'

interface BreadcrumbItem {
  label: string
  labelNe?: string
  href?: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 text-small text-ink-2 mb-6" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {index > 0 && (
            <svg className="w-4 h-4 text-ink-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          )}
            {item.href ? (
              <Link href={item.href} className="hover:text-accent transition-colors">
                <span className="lang-en">{item.label}</span>
                {item.labelNe && <span className="lang-ne">{item.labelNe}</span>}
              </Link>
            ) : (
              <span className="text-ink">
                <span className="lang-en">{item.label}</span>
                {item.labelNe && <span className="lang-ne">{item.labelNe}</span>}
              </span>
            )}
        </div>
      ))}
    </nav>
  )
}
