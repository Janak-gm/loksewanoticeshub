'use client'

import { useState } from 'react'
import { useLoko } from '@/lib/LokoContext'

interface FilterOption {
  value: string
  labelEn: string
  labelNe: string
  count?: number
}

interface FilterPillsProps {
  options: FilterOption[]
  active: string
  onChange: (value: string) => void
  showAdvanced?: boolean
}

export function FilterPills({ options, active, onChange, showAdvanced = true }: FilterPillsProps) {
  const { lang } = useLoko()
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedOrg, setSelectedOrg] = useState('')
  const [dateRange, setDateRange] = useState({ from: '', to: '' })

  const activeFilters: string[] = []
  if (selectedCategory !== 'all') activeFilters.push(selectedCategory)
  if (selectedOrg) activeFilters.push(selectedOrg)
  if (dateRange.from || dateRange.to) activeFilters.push('date-range')

  const clearFilters = () => {
    setSelectedCategory('all')
    setSelectedOrg('')
    setDateRange({ from: '', to: '' })
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 overflow-x-auto pb-1">
        {options.map(option => {
          const isActive = active === option.value
          return (
            <button
              key={option.value}
              onClick={() => onChange(option.value)}
              className={`px-4 py-2 rounded-full text-small font-medium whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? 'bg-accent text-white shadow-md'
                  : 'bg-card text-ink-2 border border-line hover:border-line-strong'
              }`}
            >
              <span className="lang-en">{option.labelEn}</span>
              <span className="lang-ne">{option.labelNe}</span>
              {option.count !== undefined && (
                <span className={`ml-1.5 text-xs ${isActive ? 'opacity-80' : 'opacity-60'}`}>
                  ({option.count})
                </span>
              )}
            </button>
          )
        })}
      </div>

      {showAdvanced && (
        <div>
          <button
            onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
            className="text-small font-medium text-accent hover:text-accent-hover transition-colors flex items-center gap-2"
          >
            <span className="lang-en">More Filters</span>
            <span className="lang-ne">थप फिल्टरहरू</span>
            <svg
              className={`w-4 h-4 transition-transform ${isAdvancedOpen ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {isAdvancedOpen && (
            <div className="mt-4 p-4 bg-muted rounded-lg border border-line space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-small font-semibold text-ink-2 mb-2">
                    <span className="lang-en">Category</span>
                    <span className="lang-ne">श्रेणी</span>
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={e => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-card border border-line rounded-lg text-small text-ink focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                  >
                    <option value="all">All Categories</option>
                    <option value="civil">Civil Service</option>
                    <option value="banking">Banking</option>
                    <option value="police">Police</option>
                  </select>
                </div>

                <div>
                  <label className="block text-small font-semibold text-ink-2 mb-2">
                    <span className="lang-en">Organization</span>
                    <span className="lang-ne">संस्था</span>
                  </label>
                  <input
                    type="text"
                    value={selectedOrg}
                    onChange={e => setSelectedOrg(e.target.value)}
                    placeholder={lang === 'en' ? 'Search organization...' : 'संस्था खोज्नुहोस्...'}
                    className="w-full px-3 py-2 bg-card border border-line rounded-lg text-small text-ink placeholder:text-ink-3 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-small font-semibold text-ink-2 mb-2">
                  <span className="lang-en">Date Range</span>
                  <span className="lang-ne">मिति दायरा</span>
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="date"
                    value={dateRange.from}
                    onChange={e => setDateRange({ ...dateRange, from: e.target.value })}
                    className="px-3 py-2 bg-card border border-line rounded-lg text-small text-ink focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                  />
                  <input
                    type="date"
                    value={dateRange.to}
                    onChange={e => setDateRange({ ...dateRange, to: e.target.value })}
                    className="px-3 py-2 bg-card border border-line rounded-lg text-small text-ink focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                  />
                </div>
              </div>

              {activeFilters.length > 0 && (
                <div className="pt-3 border-t border-line">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-small font-semibold text-ink-2">
                      <span className="lang-en">Active Filters:</span>
                      <span className="lang-ne">सक्रिय फिल्टरहरू:</span>
                    </span>
                    <button
                      onClick={clearFilters}
                      className="text-small font-medium text-urgent hover:text-urgent-hover transition-colors"
                    >
                      <span className="lang-en">Clear All</span>
                      <span className="lang-ne">सबै हटाउनुहोस्</span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeFilters.map(filter => (
                      <span
                        key={filter}
                        className="inline-flex items-center gap-2 px-3 py-1 bg-accent-subtle text-accent text-xs font-medium rounded-full"
                      >
                        {filter}
                        <button className="hover:text-accent-hover">×</button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  onClick={clearFilters}
                  className="flex-1 px-4 py-2 border border-line rounded-lg text-small font-medium text-ink-2 hover:bg-card transition-colors"
                >
                  <span className="lang-en">Clear</span>
                  <span className="lang-ne">हटाउनुहोस्</span>
                </button>
                <button
                  onClick={() => setIsAdvancedOpen(false)}
                  className="flex-1 px-4 py-2 bg-accent text-white rounded-lg text-small font-medium hover:bg-accent-hover transition-colors"
                >
                  <span className="lang-en">Apply</span>
                  <span className="lang-ne">लागू गर्नुहोस्</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
