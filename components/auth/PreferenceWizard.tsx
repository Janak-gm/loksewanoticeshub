'use client'

import { useState } from 'react'
import { CategorySelector } from './CategorySelector'
import { PostSelector } from './PostSelector'
import { PreferenceConfirmation } from './PreferenceConfirmation'

interface PreferenceWizardProps {
  onComplete: () => void
}

const categories = [
  { id: 1, name: 'Civil Service', slug: 'civil-service' },
  { id: 2, name: 'Banking', slug: 'banking' },
  { id: 3, name: 'Police', slug: 'police' },
  { id: 4, name: 'Health', slug: 'health' },
]

const postsByCategory: Record<number, { id: number; title: string }[]> = {
  1: [
    { id: 1, title: 'Nayak Subba' },
    { id: 2, title: 'Shaqha Adhikrit' },
    { id: 3, title: 'Kharidar' },
  ],
  2: [
    { id: 4, title: 'Bank Assistant' },
    { id: 5, title: 'Officer' },
  ],
  3: [
    { id: 6, title: 'Inspector' },
    { id: 7, title: 'Constable' },
  ],
  4: [
    { id: 8, title: 'Doctor' },
    { id: 9, title: 'Staff Nurse' },
  ],
}

export function PreferenceWizard({ onComplete }: PreferenceWizardProps) {
  const [step, setStep] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
  const [selectedPosts, setSelectedPosts] = useState<number[]>([])

  return (
    <div className="auth-card" style={{ maxWidth: 520 }}>
      {step === 1 && (
        <>
          <h2>Choose Your Category</h2>
          <p className="sub">Select the government category you're interested in</p>
          <CategorySelector
            categories={categories}
            selected={selectedCategory}
            onSelect={(id) => {
              setSelectedCategory(id)
              setSelectedPosts([])
            }}
          />
          <div style={{ marginTop: 24, display: 'flex', justifyContent: 'flex-end' }}>
            <button
              className="btn btn-primary"
              disabled={!selectedCategory}
              onClick={() => setStep(2)}
              style={{ opacity: selectedCategory ? 1 : 0.4, cursor: selectedCategory ? 'pointer' : 'not-allowed' }}
            >
              Next
            </button>
          </div>
        </>
      )}

      {step === 2 && selectedCategory && (
        <>
          <h2>Select Posts</h2>
          <p className="sub">Choose specific posts you want to follow</p>
          <PostSelector
            posts={postsByCategory[selectedCategory] || []}
            selected={selectedPosts}
            onSelect={(ids) => setSelectedPosts(ids)}
          />
          <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between' }}>
            <button className="btn btn-ghost" onClick={() => setStep(1)}>
              Back
            </button>
            <button
              className="btn btn-primary"
              disabled={selectedPosts.length === 0}
              onClick={() => setStep(3)}
              style={{ opacity: selectedPosts.length > 0 ? 1 : 0.4, cursor: selectedPosts.length > 0 ? 'pointer' : 'not-allowed' }}
            >
              Next
            </button>
          </div>
        </>
      )}

      {step === 3 && selectedCategory && (
        <>
          <h2>All Set!</h2>
          <PreferenceConfirmation
            category={categories.find((c) => c.id === selectedCategory)?.name || ''}
            posts={selectedPosts.map((id) => {
              const allPosts = Object.values(postsByCategory).flat()
              return allPosts.find((p) => p.id === id)?.title || ''
            })}
            onConfirm={onComplete}
            onBack={() => setStep(2)}
          />
        </>
      )}
    </div>
  )
}
