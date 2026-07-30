import type { NoticeType } from '@/types'

interface NoticeTypeBadgeProps {
  type: NoticeType | 'syllabus'
  label: string
}

const typeConfig: Record<string, string> = {
  vacancy: 'bg-[#6bcf7f] text-black border-black',
  result: 'bg-[#ffd93d] text-black border-black',
  admit_card: 'bg-[#ff4757] text-white border-black',
  syllabus_update: 'bg-[#4ecdc4] text-black border-black',
  syllabus: 'bg-[#4ecdc4] text-black border-black',
  other: 'bg-[#a29bfe] text-black border-black',
}

export function NoticeTypeBadge({ type, label }: NoticeTypeBadgeProps) {
  const colorClass = typeConfig[type] || typeConfig.other
  
  return (
    <span className={`${colorClass} px-3 py-1.5 rounded-none border-2 text-xs font-bold uppercase tracking-wider inline-block`}>
      {label}
    </span>
  )
}
