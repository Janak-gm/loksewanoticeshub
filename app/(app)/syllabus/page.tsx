'use client'

import { useState } from 'react'
import { SyllabusList } from '@/components/syllabus/SyllabusList'
import { SyllabusSidebar } from '@/components/syllabus/SyllabusSidebar'
import { Pagination } from '@/components/ui/Pagination'
import type { Syllabus } from '@/types'

const sampleSyllabuses: Syllabus[] = [
  { id: 1, title: 'Nayak Subba — 2081', postId: 1, categoryId: 1, sourceUrl: '#', pdfExternalUrl: '#', fileSize: 24576, version: 2, createdAt: new Date().toISOString() },
  { id: 2, title: 'Shaqha Adhikrit — 2081', postId: 2, categoryId: 1, sourceUrl: '#', pdfExternalUrl: '#', fileSize: 36864, version: 1, createdAt: new Date().toISOString() },
  { id: 3, title: 'Rastra Bank Asst — 2081', postId: 3, categoryId: 2, sourceUrl: '#', pdfExternalUrl: '#', fileSize: 49152, version: 3, createdAt: new Date().toISOString() },
]

export default function SyllabusPage() {
  const [category, setCategory] = useState<number | null>(null)
  const [post, setPost] = useState<number | null>(null)

  const filtered = sampleSyllabuses.filter(s => {
    if (category && s.categoryId !== category) return false
    if (post && s.postId !== post) return false
    return true
  })

  return (
    <div className="container" style={{ paddingTop: 'calc(var(--nav-h) + var(--s-4))', paddingBottom: 'var(--s-16)' }}>
      <h1 className="section-title" style={{ marginBottom: 4 }}>
        <span className="lang-en">Syllabus</span>
        <span className="lang-ne">पाठ्यक्रम</span>
      </h1>
      <p className="section-sub">
        <span className="lang-en">Browse and download exam syllabuses by post.</span>
        <span className="lang-ne">पद अनुसार परीक्षा पाठ्यक्रमहरू हेर्नुहोस् र डाउनलोड गर्नुहोस्।</span>
      </p>
      <div className="grid gap-6 items-start lg:grid-cols-[260px_1fr]">
        <SyllabusSidebar selectedCategory={category} selectedPost={post} onChange={(c, p) => { setCategory(c); setPost(p) }} />
        <div>
          <SyllabusList syllabuses={filtered} />
          <Pagination currentPage={1} totalPages={3} onPageChange={() => {}} />
        </div>
      </div>
    </div>
  )
}
