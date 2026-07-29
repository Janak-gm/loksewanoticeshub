'use client'

import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Pagination } from '@/components/ui/Pagination'
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorBanner } from '@/components/ui/ErrorBanner'
import { Modal } from '@/components/ui/Modal'
import { Spinner } from '@/components/ui/Spinner'
import { NoticeCard } from '@/components/notices/NoticeCard'
import { FilterBar } from '@/components/notices/FilterBar'
import { NoticeSummary } from '@/components/notices/NoticeSummary'
import { NoticeSourceLink } from '@/components/notices/NoticeSourceLink'
import { SyllabusCard } from '@/components/syllabus/SyllabusCard'
import { GoogleSignInButton } from '@/components/auth/GoogleSignInButton'
import { LoginForm } from '@/components/auth/LoginForm'
import { DashboardStats } from '@/components/dashboard/DashboardStats'
import { BookmarkButton } from '@/components/bookmarks/BookmarkButton'
import { useCallback, useState } from 'react'

const sampleNotice = {
  id: 1,
  title: 'Nayak Subba Vacancy — 2081/82',
  type: 'vacancy' as const,
  organization: 'PSC Nepal',
  sourceUrl: '#',
  postedDate: '3 days ago',
  createdAt: new Date().toISOString(),
}

const sampleSyllabus = {
  id: 1,
  title: 'Nayak Subba — 2081',
  postId: 1,
  categoryId: 1,
  sourceUrl: '#',
  pdfExternalUrl: '#',
  fileSize: 24576,
  version: 2,
  createdAt: new Date().toISOString(),
}

export default function DevComponentsPage() {
  const [bookmarked, setBookmarked] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  const toggleTheme = useCallback(() => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
  }, [theme])

  const toggleLang = useCallback(() => {
    const h = document.documentElement
    h.setAttribute('data-lang', h.getAttribute('data-lang') === 'en' ? 'ne' : 'en')
  }, [])

  const section = (label: string, children: React.ReactNode) => (
    <div style={{ marginBottom: 48 }}>
      <span
        className="section-ref"
        style={{ marginBottom: 16, display: 'inline-flex' }}
      >
        {label}
      </span>
      {children}
    </div>
  )

  return (
    <div style={{ padding: '32px 0' }}>
      {/* Header */}
      <div
        style={{
          background: 'linear-gradient(135deg, var(--hero-from), var(--hero-to))',
          padding: '20px 48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 48,
        }}
      >
        <div>
          <h1 style={{ fontFamily: 'var(--display)', fontSize: '1.25rem', fontWeight: 700, color: '#fff', letterSpacing: '-0.01em' }}>
            लोकसेवा नोटिस हब <span style={{ color: 'var(--accent)' }}>&middot;</span> Component Showcase
          </h1>
          <div style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>
            All {66} components rendered visually
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="icon-btn" onClick={toggleTheme} title="Toggle theme" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.6)', width: 36, height: 36, borderRadius: 'var(--radius-md)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18 }}>
              {theme === 'light' ? (
                <>
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </>
              ) : (
                <>
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </>
              )}
            </svg>
          </button>
          <button
            className="icon-btn"
            onClick={toggleLang}
            title="Toggle language"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: 'rgba(255,255,255,0.6)',
              padding: '5px 14px',
              borderRadius: '9999px',
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              fontSize: '0.7rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }} />
            <span className="lang-en">नेपाली</span>
            <span className="lang-ne">English</span>
          </button>
        </div>
      </div>

      <div className="container">
        {/* 1. Buttons */}
        {section('01 · Buttons', (
          <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <Button variant="primary">Primary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="subtle">Subtle</Button>
            <Button variant="primary" size="sm">Small</Button>
            <Button variant="primary" size="lg">Large</Button>
            <Button variant="primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, width: '100%', justifyContent: 'center' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              With Icon
            </Button>
          </div>
        ))}

        {/* 2. Badges */}
        {section('02 · Badges', (
          <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <Badge type="vacancy">Vacancy</Badge>
            <Badge type="result">Result</Badge>
            <Badge type="admit_card">Admit Card</Badge>
            <Badge type="syllabus">Syllabus</Badge>
          </div>
        ))}

        {/* 3. Cards */}
        {section('03 · Cards', (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            <Card>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Standard card with default styling</p>
            </Card>
            <Card hover>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Hover card — shadow lifts on hover</p>
            </Card>
            <Card highlight>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Highlight card — accent background</p>
            </Card>
          </div>
        ))}

        {/* 4. Input Fields */}
        {section('04 · Inputs', (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <Input label="Default" type="text" placeholder="Enter text..." />
            <Input label="Error" type="text" value="invalid@.com" error="Please enter a valid email" />
            <div className="input-group">
              <label>Select</label>
              <select className="input-field" style={{ padding: '10px 14px', appearance: 'auto' }}>
                <option>Civil Service</option>
                <option>Banking</option>
              </select>
            </div>
            <Input label="Disabled" type="text" placeholder="This field is disabled" disabled style={{ opacity: 0.4, cursor: 'not-allowed', background: 'var(--bg-muted)' }} />
          </div>
        ))}

        {/* 5. Pagination */}
        {section('05 · Pagination', (
          <Card>
            <Pagination currentPage={3} totalPages={12} onPageChange={() => {}} />
          </Card>
        ))}

        {/* 6. Loading Skeleton */}
        {section('06 · Loading Skeletons', (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            <LoadingSkeleton type="card" />
            <LoadingSkeleton type="detail" />
            <LoadingSkeleton type="text" lines={5} />
          </div>
        ))}

        {/* 7. Empty State */}
        {section('07 · Empty State', (
          <Card>
            <EmptyState
              title="No notices found"
              description="Try adjusting your search or filters to find what you're looking for."
              action={<Button variant="outline">Clear Filters</Button>}
            />
          </Card>
        ))}

        {/* 8. Error Banner */}
        {section('08 · Error Banner', (
          <ErrorBanner message="Failed to load notices. Please check your connection." onRetry={() => alert('Retry clicked')} />
        ))}

        {/* 9. Spinner */}
        {section('09 · Spinners', (
          <div className="card" style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <Spinner size="sm" />
            <Spinner size="md" />
            <Spinner size="lg" />
          </div>
        ))}

        {/* 10. Modal */}
        {section('10 · Modal', (
          <Card>
            <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Example Modal">
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 20 }}>
                This is a modal dialog. Click outside or the X to close.
              </p>
              <Button variant="primary" onClick={() => setModalOpen(false)} style={{ width: '100%', justifyContent: 'center' }}>
                Got it
              </Button>
            </Modal>
          </Card>
        ))}

        {/* 11. Notice Card */}
        {section('11 · Notice Card', (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            <NoticeCard notice={sampleNotice} index={0} />
            <NoticeCard notice={{ ...sampleNotice, type: 'result', title: 'Written Exam — Shaqha Adhikrit' }} index={1} />
            <NoticeCard notice={{ ...sampleNotice, type: 'admit_card', title: 'Admit Card — Nayak Subba' }} index={2} />
          </div>
        ))}

        {/* 12. Notice Summary Tabs */}
        {section('12 · Notice Summary Tabs', (
          <Card>
            <NoticeSummary
              summaries={{
                aiSummaryEn: 'The Public Service Commission has published a vacancy for Nayak Subba. 245 positions across all provinces.',
                aiSummaryNp: 'नेपाल लोकसेवा आयोगले नायक सुब्बाको लागि रिक्ति प्रकाशित गरेको छ। सबै प्रदेशहरूमा २४५ पदहरू।',
                internalSummary: 'Post: Nayak Subba\nLevel: Non-Gazetted I\nCategory: Civil Service\nTotal: 245 positions\nDeadline: 2081/11/15',
              }}
            />
          </Card>
        ))}

        {/* 13. Filter Bar */}
        {section('13 · Filter Bar', (
          <FilterBar />
        ))}

        {/* 14. Source Links */}
        {section('14 · Source Links', (
          <Card>
            <NoticeSourceLink sourceUrl="https://psc.gov.np" pdfUrl="#" />
          </Card>
        ))}

        {/* 15. Syllabus Card */}
        {section('15 · Syllabus Card', (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            <SyllabusCard syllabus={sampleSyllabus} />
            <SyllabusCard syllabus={{ ...sampleSyllabus, id: 2, title: 'Shaqha Adhikrit — 2081', fileSize: 36864, version: 1 }} />
            <SyllabusCard syllabus={{ ...sampleSyllabus, id: 3, title: 'Rastra Bank Asst — 2081', fileSize: 49152, version: 3 }} />
          </div>
        ))}

        {/* 16. Google Sign In */}
        {section('16 · Google Sign In Button', (
          <div className="card" style={{ maxWidth: 420 }}>
            <GoogleSignInButton />
          </div>
        ))}

        {/* 17. Auth Card */}
        {section('17 · Login Form', (
          <div className="auth-wrap" style={{ padding: 0 }}>
            <LoginForm />
          </div>
        ))}

        {/* 18. Dashboard Stats */}
        {section('18 · Dashboard Stats', (
          <DashboardStats stats={{ newNoticesToday: 12, totalNotices: 12453, totalBookmarks: 8, followedPosts: 3 }} />
        ))}

        {/* 19. Bookmark Button */}
        {section('19 · Bookmark Button', (
          <div className="card" style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <BookmarkButton isBookmarked={bookmarked} onToggle={() => setBookmarked(!bookmarked)} itemType="notice" itemId={1} />
            <span style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{bookmarked ? 'Bookmarked' : 'Not bookmarked'}</span>
          </div>
        ))}

        {/* 20. Theme Colors */}
        {section('20 · Design Tokens — Swatches', (
          <div className="card">
            <div className="swatch-grid">
              {[
                { name: 'Accent', color: 'var(--accent)', light: true },
                { name: 'Accent Hover', color: 'var(--accent-hover)', light: true },
                { name: 'Accent Subtle', color: 'var(--accent-subtle)' },
                { name: 'Background', color: 'var(--bg)' },
                { name: 'Elevated', color: 'var(--bg-elevated)' },
                { name: 'Muted', color: 'var(--bg-muted)' },
                { name: 'Text', color: 'var(--text)', light: true },
                { name: 'Text Secondary', color: 'var(--text-secondary)', light: true },
                { name: 'Text Muted', color: 'var(--text-muted)', light: true },
                { name: 'Border', color: 'var(--border)' },
                { name: 'Border Strong', color: 'var(--border-strong)' },
                { name: 'Nav BG', color: 'var(--nav-bg)' },
              ].map((s) => (
                <div key={s.name} className="swatch">
                  <div className="swatch-bar" style={{ background: s.color, border: s.name === 'Accent Subtle' ? '1px solid var(--border)' : 'none' }} />
                  <div className="swatch-info">
                    <div className="sn" style={{ color: s.light ? '#fff' : 'var(--text)' }}>{s.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
