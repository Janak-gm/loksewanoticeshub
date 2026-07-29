interface SyllabusVersionBadgeProps {
  version: number
}

export function SyllabusVersionBadge({ version }: SyllabusVersionBadgeProps) {
  return (
    <span
      className="badge badge-s"
      style={{ fontSize: '0.625rem', padding: '2px 8px' }}
    >
      v{version}
    </span>
  )
}
