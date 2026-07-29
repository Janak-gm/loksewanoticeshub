import type { Metadata } from 'next'
import { PdfPreview } from '@/components/syllabus/PdfPreview'

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params
  return {
    title: `Syllabus #${id}`,
    description: `View and download syllabus #${id} for Loksewa exam preparation. Official syllabus PDF from Nepali government sources.`,
    openGraph: {
      title: `Syllabus #${id} | Loksewa Notice Hub`,
      description: `View and download syllabus #${id} for Loksewa exam preparation.`,
      type: 'website',
    },
  }
}

export default async function SyllabusDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params
  return (
    <div className="container" style={{ maxWidth: 800 }}>
      <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '1.5rem', marginBottom: 4, color: 'var(--text)' }}>
        Nayak Subba — 2081 Syllabus
      </h1>
      <p style={{ fontSize: '0.875rem', color: 'var(--text-3)', marginBottom: 24 }}>
        Civil Service &middot; v2 &middot; 24 pages
      </p>
      <PdfPreview url="#" title="Nayak Subba — 2081 Syllabus" />
    </div>
  )
}
