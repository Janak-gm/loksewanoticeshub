'use client'

import { useAuth } from '@/lib/LokoContext'
import { DashboardNavbar } from '@/components/layout/DashboardNavbar'
import { DashboardSidebar } from '@/components/layout/DashboardSidebar'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function DashLayout({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/')
    }
  }, [user, loading, router])

  if (loading) return null
  if (!user) return null

  return (
    <>
      <DashboardNavbar />
      <div className="dash-layout">
        <DashboardSidebar />
        <main className="dash-content">{children}</main>
      </div>
    </>
  )
}
