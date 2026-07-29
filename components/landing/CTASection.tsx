'use client'

export function CTASection() {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-section">
          <div className="cta-title">
            <span className="lang-en">Stay updated on Loksewa notices.</span>
            <span className="lang-ne">लोकसेवा सूचनाहरूमा सधैं अपडेट रहनुहोस्।</span>
          </div>
          <p className="cta-sub">
            <span className="lang-en">Free to browse. Sign up only if you want personalization and bookmarks.</span>
            <span className="lang-ne">हेर्नको लागि नि:शुल्क। व्यक्तिगत र बुकमार्क चाहिन्छ भने मात्र साइन अप गर्नुहोस्।</span>
          </p>
          <div className="cta-actions">
            <a href="/auth/signup" className="btn btn-primary btn-lg">
              <span className="lang-en">Create free account</span>
              <span className="lang-ne">खाता खोल्नुहोस्</span>
            </a>
            <a href="/notices" className="btn btn-outline btn-lg">
              <span className="lang-en">Browse first</span>
              <span className="lang-ne">पहिला हेर्नुहोस्</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
