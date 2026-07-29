interface CardProps {
  children: React.ReactNode
  hover?: boolean
  highlight?: boolean
  className?: string
}

export function Card({ children, hover, highlight, className = '' }: CardProps) {
  const cls = [
    'card',
    hover ? 'card-hover' : '',
    highlight ? 'card-highlight' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return <div className={cls}>{children}</div>
}
