import type { Metadata } from 'next'
import { PreferenceManager } from '@/components/dashboard/PreferenceManager'

export const metadata: Metadata = {
  title: 'Settings',
  description: 'Manage your Loksewa Notice Hub preferences, notification settings, and account preferences.',
  openGraph: {
    title: 'Settings | Loksewa Notice Hub',
    description: 'Manage your Loksewa Notice Hub preferences and account settings.',
    type: 'website',
  },
}

export default function SettingsPage() {
  return (
    <div className="container">
      <PreferenceManager />
    </div>
  )
}
