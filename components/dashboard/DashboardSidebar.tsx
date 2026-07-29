interface DashboardSidebarProps {
  user: { name?: string; email: string }
}

export function DashboardSidebar({ user }: DashboardSidebarProps) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          className="nav-app-avatar"
          style={{ width: 40, height: 40, fontSize: '0.875rem' }}
        >
          {user.name
            ? user.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .toUpperCase()
                .slice(0, 2)
            : user.email[0].toUpperCase()}
        </div>
        <div>
          <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text)' }}>
            {user.name || (
              <>
                <span className="lang-en">User</span>
                <span className="lang-ne">प्रयोगकर्ता</span>
              </>
            )}
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>
            {user.email}
          </div>
        </div>
      </div>
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
        <a
          href="/settings"
          style={{
            display: 'block',
            padding: '8px 0',
            fontSize: '0.8125rem',
            color: 'var(--text-secondary)',
            fontWeight: 500,
          }}
        >
          <span className="lang-en">Edit Preferences</span>
          <span className="lang-ne">प्राथमिकताहरू सम्पादन गर्नुहोस्</span>
        </a>
        <a
          href="/bookmarks"
          style={{
            display: 'block',
            padding: '8px 0',
            fontSize: '0.8125rem',
            color: 'var(--text-secondary)',
            fontWeight: 500,
          }}
        >
          <span className="lang-en">Bookmarks</span>
          <span className="lang-ne">बुकमार्कहरू</span>
        </a>
        <a
          href="/auth/login"
          style={{
            display: 'block',
            padding: '8px 0',
            fontSize: '0.8125rem',
            color: 'var(--badge-a-text)',
            fontWeight: 500,
          }}
        >
          <span className="lang-en">Sign Out</span>
          <span className="lang-ne">साइन आउट</span>
        </a>
      </div>
    </div>
  )
}
