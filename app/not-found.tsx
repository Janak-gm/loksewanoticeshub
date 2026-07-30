import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="mb-6">
          <span className="text-8xl font-bold text-accent">404</span>
        </div>
        <h1 className="text-h2 font-bold text-ink mb-3">
          <span className="lang-en">Page not found</span>
          <span className="lang-ne">पृष्ठ भेटिएन</span>
        </h1>
        <p className="text-ink-2 mb-8">
          <span className="lang-en">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </span>
          <span className="lang-ne">
            तपाईंले खोज्नुभएको पृष्ठ अवस्थित छैन वा सारिएको छ।
          </span>
        </p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link href="/" className="btn btn-primary">
            <span className="lang-en">Go Home</span>
            <span className="lang-ne">गृह पृष्ठमा जानुहोस्</span>
          </Link>
          <Link href="/notices" className="btn btn-outline">
            <span className="lang-en">Browse Notices</span>
            <span className="lang-ne">सूचना ब्राउज गर्नुहोस्</span>
          </Link>
        </div>
        
        <div className="mt-12 pt-8 border-t border-line">
          <p className="text-small text-ink-3 mb-4">
            <span className="lang-en">Popular links:</span>
            <span className="lang-ne">लोकप्रिय लिङ्कहरू:</span>
          </p>
          <div className="flex flex-wrap gap-2 justify-center text-small">
            <Link href="/notices?type=vacancy" className="text-accent hover:underline">
              <span className="lang-en">Vacancy Notices</span>
              <span className="lang-ne">रिक्ति सूचना</span>
            </Link>
            <span className="text-ink-3">•</span>
            <Link href="/notices?type=result" className="text-accent hover:underline">
              <span className="lang-en">Results</span>
              <span className="lang-ne">नतिजा</span>
            </Link>
            <span className="text-ink-3">•</span>
            <Link href="/syllabus" className="text-accent hover:underline">
              <span className="lang-en">Syllabus</span>
              <span className="lang-ne">पाठ्यक्रम</span>
            </Link>
            <span className="text-ink-3">•</span>
            <Link href="/resources" className="text-accent hover:underline">
              <span className="lang-en">Resources</span>
              <span className="lang-ne">स्रोतहरू</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
