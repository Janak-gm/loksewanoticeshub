import type { Metadata } from 'next'
import { NoticeDetail } from '@/components/notices/NoticeDetail'
import { NoticeSourceLink } from '@/components/notices/NoticeSourceLink'
import { RelatedNotices } from '@/components/notices/RelatedNotices'
import { ShareButton } from '@/components/notices/ShareButton'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import type { Notice, Summary } from '@/types'

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params
  return {
    title: `Notice #${id}`,
    description: `View details of Loksewa notice #${id} — vacancy, result, admit card, or syllabus update from Nepali government websites.`,
    openGraph: {
      title: `Notice #${id} | Loksewa Notice Hub`,
      description: `View details of Loksewa notice #${id}.`,
      type: 'website',
    },
  }
}

const sampleNotice: Notice = {
  id: 1,
  title: 'Nayak Subba Vacancy Notice — 2081/82',
  type: 'vacancy',
  organization: 'Public Service Commission',
  sourceUrl: 'https://psc.gov.np',
  pdfUrl: '#',
  postedDate: 'Magh 15, 2081',
  deadline: 'Falgun 15, 2081',
  createdAt: new Date().toISOString(),
}

const sampleSummary: Summary = {
  id: 1,
  noticeId: 1,
  internalSummary: 'Post: Nayak Subba\nLevel: Non-Gazetted I\nCategory: Civil Service — Administration\nOrg: Ministry of Home Affairs\nTotal: 245 positions\nDeadline: 2081/11/15\nSource: psc.gov.np',
  aiSummaryEn: 'The Public Service Commission has published a vacancy for Nayak Subba (Non-Gazetted First Class). 245 positions across all provinces. Minimum: Bachelor\'s degree. Deadline: Falgun 15, 2081.',
  aiSummaryNp: 'नेपाल लोकसेवा आयोगले नायक सुब्बा (राजपत्र अनंकित प्रथम श्रेणी) को लागि रिक्ति प्रकाशित गरेको छ। सबै प्रदेशहरूमा २४५ पदहरू। न्यूनतम: स्नातक। म्याद: फागुन १५, २०८१।',
  createdAt: new Date().toISOString(),
}

export default async function NoticeDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params
  const noticeUrl = `${process.env.NEXT_PUBLIC_BASE_URL || 'https://loksewanotices.com'}/notices/${params.id}`
  
  return (
    <div className="container" style={{ maxWidth: 800, paddingTop: 'calc(var(--nav-h) + var(--s-4))', paddingBottom: 'var(--s-16)' }}>
      <Breadcrumb
        items={[
          { label: 'Notices', labelNe: 'सूचनाहरू', href: '/notices' },
          { label: sampleNotice.title, labelNe: sampleNotice.title },
        ]}
      />
      <div className="flex items-center justify-between mb-4">
        <h1 className="sr-only">{sampleNotice.title}</h1>
        <ShareButton url={noticeUrl} title={sampleNotice.title} />
      </div>
      <NoticeDetail notice={sampleNotice} summary={sampleSummary} />
      <div style={{ marginTop: 24 }}>
        <NoticeSourceLink sourceUrl={sampleNotice.sourceUrl} pdfUrl={sampleNotice.pdfUrl} />
      </div>
      <div style={{ marginTop: 48 }}>
        <RelatedNotices noticeId={1} categoryId={1} />
      </div>
    </div>
  )
}
