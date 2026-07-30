'use client'

import { useState } from 'react'
import { FilterPills } from './FilterPills'

const categories = [
  { value: 'all', labelEn: 'All', labelNe: 'सबै', count: 12 },
  { value: 'civil', labelEn: 'Civil Service', labelNe: 'निजामती सेवा', count: 4 },
  { value: 'banking', labelEn: 'Banking', labelNe: 'बैंकिङ', count: 1 },
  { value: 'police', labelEn: 'Police', labelNe: 'प्रहरी', count: 1 },
  { value: 'armed', labelEn: 'Armed Police', labelNe: 'सशस्त्र प्रहरी', count: 1 },
  { value: 'education', labelEn: 'Education', labelNe: 'शिक्षा', count: 1 },
  { value: 'health', labelEn: 'Health', labelNe: 'स्वास्थ्य', count: 1 },
  { value: 'judiciary', labelEn: 'Judiciary', labelNe: 'न्यायपालिका', count: 1 },
  { value: 'corporation', labelEn: 'Public Corp.', labelNe: 'सार्वजनिक निगम', count: 1 },
  { value: 'university', labelEn: 'University', labelNe: 'विश्वविद्यालय', count: 1 },
]

export function FilterBar() {
  const [active, setActive] = useState('all')
  
  return <FilterPills options={categories} active={active} onChange={setActive} showAdvanced={true} />
}
