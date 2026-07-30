interface DeadlineBadgeProps {
  deadline: string
}

export function DeadlineBadge({ deadline }: DeadlineBadgeProps) {
  const parsed = Date.parse(deadline)
  if (isNaN(parsed)) return null
  
  const now = Date.now()
  const daysLeft = Math.ceil((parsed - now) / (1000 * 60 * 60 * 24))
  
  if (daysLeft > 14) return null
  if (daysLeft < 0) return null
  
  const isUrgent = daysLeft <= 7
  
  return (
    <div className={`${isUrgent ? 'bg-[#ff4757] text-white' : 'bg-white text-black'} border-[2px] border-black px-3 py-1.5 rounded-none inline-flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider`}>
      {isUrgent && <span>⚠️</span>}
      <span className="lang-en">{daysLeft}d LEFT</span>
      <span className="lang-ne">{daysLeft} दिन</span>
    </div>
  )
}
