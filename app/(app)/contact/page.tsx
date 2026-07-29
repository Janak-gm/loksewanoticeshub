'use client'

import { useLoko } from '@/lib/LokoContext'

export default function ContactPage() {
  const { lang } = useLoko()

  return (
    <div className="container" style={{ paddingTop: 'calc(var(--nav-h) + var(--s-4))', paddingBottom: 'var(--s-16)' }}>
      <div style={{ maxWidth: 560 }}>
        <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '2rem', marginBottom: 8, color: 'var(--text)' }}>
          <span className="lang-en">Contact Us</span>
          <span className="lang-ne">सम्पर्क गर्नुहोस्</span>
        </h1>
        <p style={{ color: 'var(--text-3)', fontSize: '0.9375rem', marginBottom: 32, lineHeight: 1.7 }}>
          <span className="lang-en">Have a question, suggestion, or want to report an issue? We&apos;d love to hear from you.</span>
          <span className="lang-ne">कुनै प्रश्न, सुझाव, वा समस्या रिपोर्ट गर्न चाहनुहुन्छ? हामी तपाईंबाट सुन्न चाहन्छौं।</span>
        </p>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text)', marginBottom: 4 }}>
              <span className="lang-en">Email</span>
              <span className="lang-ne">इमेल</span>
            </div>
            <a href="mailto:hello@loksewanoticehub.com" style={{ color: 'var(--accent)', fontSize: '0.9375rem' }}>hello@loksewanoticehub.com</a>
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text)', marginBottom: 4 }}>
              <span className="lang-en">GitHub</span>
              <span className="lang-ne">गिटहब</span>
            </div>
            <a href="#" style={{ color: 'var(--accent)', fontSize: '0.9375rem' }}>github.com/loksewa-notice-hub</a>
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text)', marginBottom: 4 }}>
              <span className="lang-en">Response Time</span>
              <span className="lang-ne">प्रतिक्रिया समय</span>
            </div>
            <p style={{ color: 'var(--text-2)', fontSize: '0.875rem', lineHeight: 1.6 }}>
              <span className="lang-en">We typically respond within 24&ndash;48 hours.</span>
              <span className="lang-ne">हामी सामान्यतया २४&ndash;४८ घण्टा भित्र जवाफ दिन्छौं।</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
