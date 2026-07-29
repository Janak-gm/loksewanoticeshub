'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function DashPage() {
  const router = useRouter()
  useEffect(() => { router.replace('/dashboard/notices') }, [router])
  return null
}
