'use client'

import { useLoko } from '@/lib/LokoContext'

export default function TermsPage() {
  const { lang } = useLoko()

  return (
    <div className="container" style={{ paddingTop: 'calc(var(--nav-h) + var(--s-4))', paddingBottom: 'var(--s-16)' }}>
      <div className="prose">
        <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '2rem', marginBottom: 8, color: 'var(--text)' }}>
          <span className="lang-en">Terms &amp; Conditions</span>
          <span className="lang-ne">नियम र सर्तहरू</span>
        </h1>
        <p style={{ color: 'var(--text-3)', fontSize: '0.875rem', marginBottom: 32 }}><span className="lang-en">Last updated: July 2026</span><span className="lang-ne">अन्तिम अद्यावधिक: जुलाई २०२६</span></p>

        <section style={{ marginBottom: 28 }}>
          <h2 style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '1.25rem', marginBottom: 8, color: 'var(--text)' }}>
            <span className="lang-en">Use of Service</span>
            <span className="lang-ne">सेवाको प्रयोग</span>
          </h2>
          <p style={{ color: 'var(--text-2)', lineHeight: 1.7, fontSize: '0.9375rem' }}>
            <span className="lang-en">Loksewa Notice Hub collects publicly available government notices for informational purposes. We do not guarantee completeness, accuracy, or timeliness of any notice. Users are encouraged to verify critical information from official sources.</span>
            <span className="lang-ne">लोकसेवा नोटिस हबले सार्वजनिक रूपमा उपलब्ध सरकारी सूचनाहरू जानकारीको लागि एकै ठाउँमा ल्याउँछ। हामी कुनै पनि सूचनाको पूर्णता, शुद्धता, वा समयबद्धताको ग्यारेन्टी गर्दैनौं। प्रयोगकर्ताहरूलाई आधिकारिक स्रोतहरूबाट महत्वपूर्ण जानकारी प्रमाणित गर्न प्रोत्साहित गरिन्छ।</span>
          </p>
        </section>

        <section style={{ marginBottom: 28 }}>
          <h2 style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '1.25rem', marginBottom: 8, color: 'var(--text)' }}>
            <span className="lang-en">User Accounts</span>
            <span className="lang-ne">प्रयोगकर्ता खाताहरू</span>
          </h2>
          <p style={{ color: 'var(--text-2)', lineHeight: 1.7, fontSize: '0.9375rem' }}>
            <span className="lang-en">You are responsible for maintaining the confidentiality of your account credentials. You agree not to misuse the service, including attempting to copy or extract data from our platform or disrupt its operation.</span>
            <span className="lang-ne">तपाईं आफ्नो खाता प्रमाणहरूको गोपनीयता कायम राख्न जिम्मेवार हुनुहुन्छ। तपाईं सेवाको दुरुपयोग नगर्न सहमत हुनुहुन्छ, जसमा हाम्रो प्लेटफर्मबाट डेटा कपी वा निकाल्ने वा यसको सञ्चालनमा अवरोध गर्ने प्रयास समावेश छ।</span>
          </p>
        </section>

        <section style={{ marginBottom: 28 }}>
          <h2 style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '1.25rem', marginBottom: 8, color: 'var(--text)' }}>
            <span className="lang-en">Limitation of Liability</span>
            <span className="lang-ne">दायित्वको सीमा</span>
          </h2>
          <p style={{ color: 'var(--text-2)', lineHeight: 1.7, fontSize: '0.9375rem' }}>
            <span className="lang-en">Loksewa Notice Hub is provided &quot;as is&quot; without any warranty. We shall not be liable for any damages arising from the use of this service. This is a community-driven project and is not affiliated with the Government of Nepal.</span>
            <span className="lang-ne">लोकसेवा नोटिस हब कुनै पनि वारेन्टी बिना &quot;जस्तो छ&quot; प्रदान गरिएको छ। हामी यस सेवाको प्रयोगबाट उत्पन्न हुने कुनै पनि क्षतिको लागि उत्तरदायी हुने छैनौं। यो एक सामुदायिक-संचालित परियोजना हो र नेपाल सरकारसँग सम्बद्ध छैन।</span>
          </p>
        </section>
      </div>
    </div>
  )
}
