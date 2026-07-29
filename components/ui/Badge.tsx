import type { NoticeType } from '@/types'

interface BadgeProps {
  type: NoticeType | 'syllabus'
  children: React.ReactNode
}

const badgeMap: Record<string, string> = {
  vacancy: 'badge-v',
  result: 'badge-r',
  admit_card: 'badge-a',
  syllabus_update: 'badge-s',
  other: 'badge-v',
  syllabus: 'badge-s',
}

export function Badge({ type, children }: BadgeProps) {
  return <span className={`badge ${badgeMap[type] || 'badge-v'}`}>{children}</span>
}
