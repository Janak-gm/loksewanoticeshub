import type { Metadata } from 'next'
import { PdfPreview } from '@/components/syllabus/PdfPreview'
import { ShareButton } from '@/components/notices/ShareButton'
import { Breadcrumb } from '@/components/ui/Breadcrumb'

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
  const syllabusUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'https://loksewanotices.com'}/syllabus/${params.id}`
  const title = 'Nayak Subba — 2081 Syllabus'
  
  return (
    <div className="container" style={{ maxWidth: 800, paddingTop: 'calc(var(--nav-h) + var(--s-4))', paddingBottom: 'var(--s-16)' }}>
      <Breadcrumb
        items={[
          { label: 'Syllabus', labelNe: 'पाठ्यक्रम', href: '/syllabus' },
          { label: title, labelNe: title },
        ]}
      />
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-ink mb-1">{title}</h1>
          <p className="text-small text-ink-3">
            <span className="lang-en">Civil Service · v2 · 24 pages</span>
            <span className="lang-ne">निजामती सेवा · v2 · २४ पृष्ठहरू</span>
          </p>
        </div>
        <ShareButton url={syllabusUrl} title={title} />
      </div>
      <PdfPreview url="#" title={title} />
      <div className="mt-8 p-4 bg-muted border border-line rounded-lg">
        <h2 className="text-small font-semibold text-ink mb-2">
          <span className="lang-en">About this syllabus</span>
          <span className="lang-ne">यो पाठ्यक्रम बारे</span>
        </h2>
        <p className="text-xs text-ink-2 leading-relaxed">
          <span className="lang-en">Official syllabus for Nayak Subba position, approved by Public Service Commission. Contains detailed exam structure, subject breakdown, and recommended study materials.</span>
          <span className="lang-ne">लोक सेवा आयोग द्वारा अनुमोदित नायक सुब्बा पदको लागि आधिकारिक पाठ्यक्रम। विस्तृत परीक्षा संरचना, विषय विभाजन, र सिफारिस गरिएका अध्ययन सामग्रीहरू समावेश गर्दछ।</span>
        </p>
      </div>
    </div>
  )
}
