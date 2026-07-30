interface DeadlineBadgeProps {
  deadline: string
}

export function DeadlineBadge({ deadline }: DeadlineBadgeProps) {
  const parsed = Date.parse(deadline)
  if (isNaN(parsed)) return null
  
  const now = Date.now()
  const daysLeft = Math.ceil((parsed - now) / (1000 * 60 * 60 * 24))
  
  if (daysLeft > 14) return null
  
  let className = 'px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 font-bold text-xs uppercase tracking-wide'
  let label = `${daysLeft} DAYS`
  
  if (daysLeft < 0) return null
  
  if (daysLeft <= 3) {
    className += ' bg-urgent text-white animate-pulse'
  } else if (daysLeft <= 7) {
    className += ' bg-warn text-amber-950'
  } else {
    className += ' bg-accent text-white'
  }
  
  return (
    <div className={className}>
      <span>⏰</span>
      <span>{label}</span>
    </div>
  )
}
