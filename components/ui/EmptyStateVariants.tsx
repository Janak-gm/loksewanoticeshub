import Link from 'next/link'

export function EmptyBookmarks() {
  return (
    <div className="text-center py-16 px-6">
      <div className="w-20 h-20 mx-auto mb-6 rounded-none bg-white border-[3px] border-black flex items-center justify-center shadow-[5px_5px_0_#000]">
        <svg className="w-10 h-10 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
        </svg>
      </div>
      <h3 className="text-xl font-black text-ink mb-3 uppercase">
        <span className="lang-en">No bookmarks yet</span>
        <span className="lang-ne">कुनै बुकमार्क छैन</span>
      </h3>
      <p className="text-small text-ink-2 mb-8 max-w-sm mx-auto font-semibold">
        <span className="lang-en">
          You haven&apos;t bookmarked any notices yet. Click the 🔖 button on any notice to save it here.
        </span>
        <span className="lang-ne">
          तपाईंले अझैसम्म कुनै सूचना बुकमार्क गर्नुभएको छैन। सूचनामा 🔖 बटन क्लिक गरेर बुकमार्क गर्नुहोस्।
        </span>
      </p>
      <Link href="/notices" className="btn btn-primary">
        <span className="lang-en">Browse Notices</span>
        <span className="lang-ne">सूचना ब्राउज गर्नुहोस्</span>
      </Link>
    </div>
  )
}

export function EmptySearchResults({ query }: { query: string }) {
  return (
    <div className="text-center py-16 px-6">
      <div className="w-20 h-20 mx-auto mb-6 rounded-none bg-white border-[3px] border-black flex items-center justify-center shadow-[5px_5px_0_#000]">
        <svg className="w-10 h-10 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
      </div>
      <h3 className="text-xl font-black text-ink mb-3 uppercase">
        <span className="lang-en">No results found</span>
        <span className="lang-ne">कुनै नतिजा भेटिएन</span>
      </h3>
      <p className="text-small text-ink-2 mb-8 font-semibold">
        <span className="lang-en">
          No notices found for &quot;<strong>{query}</strong>&quot;
        </span>
        <span className="lang-ne">
          &quot;<strong>{query}</strong>&quot; को लागि कुनै सूचना भेटिएन।
        </span>
      </p>
      <div className="flex gap-3 justify-center">
        <button className="btn btn-outline">
          <span className="lang-en">Clear Filters</span>
          <span className="lang-ne">फिल्टर हटाउनुहोस्</span>
        </button>
        <Link href="/notices" className="btn btn-primary">
          <span className="lang-en">View All Notices</span>
          <span className="lang-ne">सबै सूचना हेर्नुहोस्</span>
        </Link>
      </div>
    </div>
  )
}

export function EmptyNotices() {
  return (
    <div className="text-center py-16 px-6">
      <div className="w-20 h-20 mx-auto mb-6 rounded-none bg-white border-[3px] border-black flex items-center justify-center shadow-[5px_5px_0_#000]">
        <svg className="w-10 h-10 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
        </svg>
      </div>
      <h3 className="text-xl font-black text-ink mb-3 uppercase">
        <span className="lang-en">No notices available</span>
        <span className="lang-ne">कुनै सूचना उपलब्ध छैन</span>
      </h3>
      <p className="text-small text-ink-2 mb-8 font-semibold">
        <span className="lang-en">
          There are no notices matching your preferences yet. Check back soon!
        </span>
        <span className="lang-ne">
          तपाईंको प्राथमिकता अनुसार कुनै सूचना छैन। चाँडै फेरि जाँच गर्नुहोस्!
        </span>
      </p>
      <Link href="/notices" className="btn btn-primary">
        <span className="lang-en">View All Notices</span>
        <span className="lang-ne">सबै सूचना हेर्नुहोस्</span>
      </Link>
    </div>
  )
}
