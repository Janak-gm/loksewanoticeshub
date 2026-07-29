'use client'

import { LokoProvider, AuthProvider } from '@/lib/LokoContext'

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <LokoProvider>{children}</LokoProvider>
    </AuthProvider>
  )
}
