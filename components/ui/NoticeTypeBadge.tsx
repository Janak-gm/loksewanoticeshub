import type { NoticeType } from '@/types'

interface NoticeTypeBadgeProps {
  type: NoticeType | 'syllabus'
  label: string
}

const typeConfig: Record<string, string> = {
  vacancy: 'bg-ok-subtle text-ok',
  result: 'bg-accent-subtle text-accent',
  admit_card: 'bg-warn-subtle text-warn',
  syllabus_update: 'bg-purple-100 text-purple-700',
  syllabus: 'bg-purple-100 text-purple-700',
  other: 'bg-muted text-ink-3',
}

export function NoticeTypeBadge({ type, label }: NoticeTypeBadgeProps) {
  const colorClass = typeConfig[type] || typeConfig.other
  
  return (
    <span className={`${colorClass} px-2.5 py-1 rounded text-xs font-semibold uppercase tracking-wide inline-block`}>
      {label}
    </span>
  )
}
