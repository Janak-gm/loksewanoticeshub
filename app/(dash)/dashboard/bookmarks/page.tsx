'use client'

export default function DashBookmarksPage() {
  return (
    <div>
      <h1 className="section-title" style={{ marginBottom: 4 }}>
        <span className="lang-en">Bookmarks</span>
        <span className="lang-ne">बुकमार्कहरू</span>
      </h1>
      <p className="section-sub" style={{ marginBottom: 24 }}>
        <span className="lang-en">Saved notices and syllabuses.</span>
        <span className="lang-ne">सुरक्षित गरिएका सूचनाहरू र पाठ्यक्रमहरू।</span>
      </p>
      <div className="empty-state" style={{ marginTop: 48 }}>
        <div className="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
        </div>
        <h3><span className="lang-en">No bookmarks yet</span><span className="lang-ne">कुनै बुकमार्क छैन</span></h3>
        <p><span className="lang-en">Save notices and syllabuses to access them quickly.</span><span className="lang-ne">सूचनाहरू र पाठ्यक्रमहरू सुरक्षित गर्नुहोस् ताकि तिनीहरूलाई छिटो पहुँच गर्न सक्नुहोस्।</span></p>
      </div>
    </div>
  )
}
