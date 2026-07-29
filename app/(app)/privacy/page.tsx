'use client'

import { useLoko } from '@/lib/LokoContext'

export default function PrivacyPage() {
  const { lang } = useLoko()

  return (
    <div className="container" style={{ paddingTop: 'calc(var(--nav-h) + var(--s-4))', paddingBottom: 'var(--s-16)' }}>
      <div className="prose">
        <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '2rem', marginBottom: 8, color: 'var(--text)' }}>
          <span className="lang-en">Privacy Policy</span>
          <span className="lang-ne">गोपनीयता नीति</span>
        </h1>
        <p style={{ color: 'var(--text-3)', fontSize: '0.875rem', marginBottom: 32 }}><span className="lang-en">Last updated: July 2026</span><span className="lang-ne">अन्तिम अद्यावधिक: जुलाई २०२६</span></p>

        <section style={{ marginBottom: 28 }}>
          <h2 style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '1.25rem', marginBottom: 8, color: 'var(--text)' }}>
            <span className="lang-en">Information We Collect</span>
            <span className="lang-ne">हामीले सङ्कलन गर्ने जानकारी</span>
          </h2>
          <p style={{ color: 'var(--text-2)', lineHeight: 1.7, fontSize: '0.9375rem' }}>
            <span className="lang-en">We collect only the information you provide during account creation: your name, email address, and the posts you are preparing for. We do not collect any browsing history, location data, or personal information beyond what you explicitly share.</span>
            <span className="lang-ne">हामी तपाईंले खाता सिर्जना गर्दा प्रदान गर्नुभएको जानकारी मात्र सङ्कलन गर्छौं: तपाईंको नाम, इमेल ठेगाना, र तपाईं तयारी गरिरहेको पद। हामी तपाईंले स्पष्ट रूपमा साझा नगरेसम्म कुनै ब्राउजिङ इतिहास, स्थान डेटा, वा व्यक्तिगत जानकारी सङ्कलन गर्दैनौं।</span>
          </p>
        </section>

        <section style={{ marginBottom: 28 }}>
          <h2 style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '1.25rem', marginBottom: 8, color: 'var(--text)' }}>
            <span className="lang-en">How We Use Your Information</span>
            <span className="lang-ne">हामी तपाईंको जानकारी कसरी प्रयोग गर्छौं</span>
          </h2>
          <p style={{ color: 'var(--text-2)', lineHeight: 1.7, fontSize: '0.9375rem' }}>
            <span className="lang-en">Your information is used solely to: (a) provide personalized notice feeds based on your selected posts, (b) save your bookmarks across devices, and (c) send email notifications if you opt in. We never share your data with third parties.</span>
            <span className="lang-ne">तपाईंको जानकारी केवल यसको लागि प्रयोग गरिन्छ: (क) तपाईंको चयन गरिएको पदको आधारमा व्यक्तिगत सूचना फिड प्रदान गर्न, (ख) तपाईंको बुकमार्कहरू विभिन्न उपकरणहरूमा सुरक्षित गर्न, र (ग) यदि तपाईंले रोजेमा इमेल सूचनाहरू पठाउन। हामी तपाईंको डेटा तेस्रो पक्षसँग साझा गर्दैनौं।</span>
          </p>
        </section>

        <section style={{ marginBottom: 28 }}>
          <h2 style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '1.25rem', marginBottom: 8, color: 'var(--text)' }}>
            <span className="lang-en">Data Security</span>
            <span className="lang-ne">डेटा सुरक्षा</span>
          </h2>
          <p style={{ color: 'var(--text-2)', lineHeight: 1.7, fontSize: '0.9375rem' }}>
            <span className="lang-en">We use industry-standard encryption and security practices. Your password is securely encrypted and never stored in readable form. We regularly review our security measures to protect your data.</span>
            <span className="lang-ne">हामी उद्योग-स्तरीय एन्क्रिप्सन र सुरक्षा अभ्यासहरू प्रयोग गर्छौं। तपाईंको पासवर्ड सुरक्षित रूपमा एन्क्रिप्ट गरिएको छ र कहिल्यै पढ्न सकिने रूपमा भण्डारण गरिँदैन। हामी तपाईंको डेटा सुरक्षित गर्न आफ्नो सुरक्षा उपायहरू नियमित रूपमा समीक्षा गर्छौं।</span>
          </p>
        </section>

        <section style={{ marginBottom: 28 }}>
          <h2 style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '1.25rem', marginBottom: 8, color: 'var(--text)' }}>
            <span className="lang-en">Contact</span>
            <span className="lang-ne">सम्पर्क</span>
          </h2>
          <p style={{ color: 'var(--text-2)', lineHeight: 1.7, fontSize: '0.9375rem' }}>
            <span className="lang-en">If you have any questions about this privacy policy, please <a href="/contact" style={{ color: 'var(--accent)', fontWeight: 600 }}>contact us</a>.</span>
            <span className="lang-ne">यस गोपनीयता नीतिको बारेमा कुनै प्रश्नहरू छन् भने, कृपया <a href="/contact" style={{ color: 'var(--accent)', fontWeight: 600 }}>हामीलाई सम्पर्क गर्नुहोस्</a>।</span>
          </p>
        </section>
      </div>
    </div>
  )
}
