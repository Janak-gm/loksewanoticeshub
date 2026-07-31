export function NoticeCardSkeleton() {
  return (
    <div className="bg-card border border-line rounded-none p-5 animate-pulse">
      <div className="flex justify-between items-start mb-3">
        <div className="h-5 bg-muted rounded w-20"></div>
        <div className="h-6 bg-muted rounded-none w-24"></div>
      </div>
      <div className="h-7 bg-muted rounded w-4/5 mb-2"></div>
      <div className="h-7 bg-muted rounded w-3/5 mb-3"></div>
      <div className="h-4 bg-muted rounded w-40 mb-2"></div>
      <div className="flex gap-3 mb-4">
        <div className="h-3 bg-muted rounded w-24"></div>
        <div className="h-3 bg-muted rounded w-32"></div>
      </div>
      <div className="border-t border-line pt-4 flex justify-between items-center">
        <div className="h-4 bg-muted rounded w-28"></div>
        <div className="h-8 bg-muted rounded w-8"></div>
      </div>
    </div>
  )
}

export function NoticesPageSkeleton() {
  return (
    <div className="container pt-20 pb-10">
      <div className="h-10 bg-muted rounded w-48 mb-3 animate-pulse"></div>
      <div className="h-5 bg-muted rounded w-80 mb-8 animate-pulse"></div>
      
      <div className="flex gap-2 mb-6">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="h-8 bg-muted rounded-none w-24 animate-pulse"></div>
        ))}
      </div>
      
      <div className="space-y-4">
        <NoticeCardSkeleton />
        <NoticeCardSkeleton />
        <NoticeCardSkeleton />
      </div>
    </div>
  )
}
