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
    <div className="flex items-center justify-center gap-2 pt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-4 py-2 rounded-none border-[3px] border-black text-small font-bold text-black bg-white hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0_#000] disabled:opacity-40 disabled:cursor-not-allowed transition-none shadow-[3px_3px_0_#000] uppercase tracking-wide"
      >
        <span className="lang-en">← Prev</span>
        <span className="lang-ne">← अघिल्लो</span>
      </button>

      {pages.map((page, index) => (
        <div key={index}>
          {page === '...' ? (
            <span className="px-2 text-ink font-bold">...</span>
          ) : (
            <button
              onClick={() => onPageChange(page as number)}
              className={`px-4 py-2 rounded-none text-small font-bold min-w-[44px] transition-none border-[3px] border-black ${
                currentPage === page
                  ? 'bg-[#ff6b35] text-white translate-x-[2px] translate-y-[2px] shadow-none'
                  : 'bg-white text-black shadow-[3px_3px_0_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0_#000]'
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
        className="px-4 py-2 rounded-none border-[3px] border-black text-small font-bold text-black bg-white hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0_#000] disabled:opacity-40 disabled:cursor-not-allowed transition-none shadow-[3px_3px_0_#000] uppercase tracking-wide"
      >
        <span className="lang-en">Next →</span>
        <span className="lang-ne">अर्को →</span>
      </button>
    </div>
  )
}
