'use client'

import { useLoko } from '@/lib/LokoContext'

interface DateRangePickerProps {
  from: string
  to: string
  onChange: (from: string, to: string) => void
}

export function DateRangePicker({ from, to, onChange }: DateRangePickerProps) {
  const { lang } = useLoko()

  return (
    <div>
      <label className="block text-small font-semibold text-ink-2 mb-2">
        <span className="lang-en">Date Range</span>
        <span className="lang-ne">मिति दायरा</span>
      </label>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="date-from" className="sr-only">
            {lang === 'en' ? 'From date' : 'देखि मिति'}
          </label>
          <input
            id="date-from"
            type="date"
            value={from}
            onChange={e => onChange(e.target.value, to)}
            className="w-full px-3 py-2 bg-card border border-line rounded-lg text-small text-ink focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
            aria-label={lang === 'en' ? 'From date' : 'देखि मिति'}
          />
        </div>
        <div>
          <label htmlFor="date-to" className="sr-only">
            {lang === 'en' ? 'To date' : 'सम्म मिति'}
          </label>
          <input
            id="date-to"
            type="date"
            value={to}
            onChange={e => onChange(from, e.target.value)}
            className="w-full px-3 py-2 bg-card border border-line rounded-lg text-small text-ink focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
            aria-label={lang === 'en' ? 'To date' : 'सम्म मिति'}
          />
        </div>
      </div>
    </div>
  )
}
