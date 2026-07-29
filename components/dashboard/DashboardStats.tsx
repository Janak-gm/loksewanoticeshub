import type { DashboardStats as Stats } from '@/types'

interface DashboardStatsProps {
  stats: Stats
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const items = [
    { label: 'New Today', value: stats.newNoticesToday },
    { label: 'Total Notices', value: stats.totalNotices },
    { label: 'Bookmarks', value: stats.totalBookmarks },
    { label: 'Followed', value: stats.followedPosts },
  ]

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 12,
        marginBottom: 32,
      }}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="card"
          style={{ padding: '16px 20px', textAlign: 'center' }}
        >
          <div
            style={{
              fontFamily: 'var(--display)',
              fontSize: '1.5rem',
              fontWeight: 700,
              color: 'var(--accent)',
              lineHeight: 1,
              marginBottom: 4,
            }}
          >
            {item.value}
          </div>
          <div
            style={{
              fontSize: '0.75rem',
              color: 'var(--text-muted)',
              fontWeight: 500,
            }}
          >
            {item.label}
          </div>
        </div>
      ))}
    </div>
  )
}
