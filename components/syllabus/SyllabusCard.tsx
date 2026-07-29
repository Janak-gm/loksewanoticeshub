import { Badge } from '@/components/ui/Badge'
import type { Syllabus } from '@/types'

interface SyllabusCardProps {
  syllabus: Syllabus
}

export function SyllabusCard({ syllabus }: SyllabusCardProps) {
  return (
    <div
      className="card card-hover"
      style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <Badge type="syllabus">Syllabus</Badge>
      </div>
      <h3
        style={{
          fontFamily: 'var(--display)',
          fontWeight: 600,
          fontSize: '1.0625rem',
          color: 'var(--text)',
        }}
      >
        {syllabus.title}
      </h3>
      <div
        style={{
          display: 'flex',
          gap: 12,
          fontSize: '0.8125rem',
          color: 'var(--text-muted)',
          flexWrap: 'wrap',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ width: 14, height: 14 }}
          >
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
          </svg>
          v{syllabus.version}
        </span>
        {syllabus.fileSize && <span>{Math.round(syllabus.fileSize / 1024)} KB</span>}
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
        <a
          href={`/syllabus/${syllabus.id}`}
          className="btn btn-primary btn-sm"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ width: 14, height: 14 }}
          >
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          Preview
        </a>
        <a
          href={syllabus.pdfExternalUrl || '#'}
          className="btn btn-outline btn-sm"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ width: 14, height: 14 }}
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          PDF
        </a>
      </div>
    </div>
  )
}
