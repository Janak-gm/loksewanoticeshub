import { SyllabusCard } from './SyllabusCard'
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton'
import type { Syllabus } from '@/types'

interface SyllabusListProps {
  syllabuses: Syllabus[]
  loading?: boolean
}

export function SyllabusList({ syllabuses, loading }: SyllabusListProps) {
  if (loading) {
    return (
      <div className="grid-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <LoadingSkeleton key={i} type="card" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid-3">
      {syllabuses.map((s) => (
        <SyllabusCard key={s.id} syllabus={s} />
      ))}
    </div>
  )
}
