'use client'

import { useLoko } from '@/lib/LokoContext'

export function Bilingual({ en, ne }: { en: React.ReactNode; ne: React.ReactNode }) {
  const { lang } = useLoko()
  return <>{lang === 'ne' ? ne : en}</>
}
