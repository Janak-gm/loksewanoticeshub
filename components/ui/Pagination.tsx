'use client'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const pages: (number | string)[] = []
  
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i)
    }
  } else {
    pages.push(1)
    
    if (currentPage > 3) pages.push('...')
    
    const start = Math.max(2, currentPage - 1)
    const end = Math.min(totalPages - 1, currentPage + 1)
    
    for (let i = start; i <= end; i++) {
      pages.push(i)
    }
    
    if (currentPage < totalPages - 2) pages.push('...')
    
    pages.push(totalPages)
  }

  return (
    <div className="flex items-center justify-center gap-1 pt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-2 rounded-lg border border-line text-small font-medium text-ink-2 hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        <span className="lang-en">← Prev</span>
        <span className="lang-ne">← अघिल्लो</span>
      </button>

      {pages.map((page, index) => (
        <div key={index}>
          {page === '...' ? (
            <span className="px-2 text-ink-3">...</span>
          ) : (
            <button
              onClick={() => onPageChange(page as number)}
              className={`px-4 py-2 rounded-lg text-small font-medium min-w-[40px] transition-colors ${
                currentPage === page
                  ? 'bg-accent text-white'
                  : 'border border-line text-ink-2 hover:bg-muted'
              }`}
            >
              {page}
            </button>
          )}
        </div>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-2 rounded-lg border border-line text-small font-medium text-ink-2 hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        <span className="lang-en">Next →</span>
        <span className="lang-ne">अर्को →</span>
      </button>
    </div>
  )
}
