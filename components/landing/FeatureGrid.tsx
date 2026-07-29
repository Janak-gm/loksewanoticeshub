'use client'

export function FeatureGrid() {
  const features = [
    {
      num: '01',
      titleEn: 'Clear summaries in Nepali & English',
      titleNe: 'नेपाली र अंग्रेजीमा स्पष्ट सारांश',
      descEn: 'Every notice comes with a simple summary — read the key points in 3 seconds instead of scrolling through long government PDFs. Switch languages with one tap.',
      descNe: 'हरेक सूचनामा सजिलो सारांश आउँछ — लामो सरकारी PDF स्क्रोल गर्नुपर्दैन, ३ सेकेन्डमा मुख्य कुरा पढ्नुहोस्। एक ट्यापले भाषा बदल्नुहोस्।',
      subEn: 'Post count, deadline, qualifications, fee, application method — all highlighted for you.',
      subNe: 'पद संख्या, म्याद, योग्यता, शुल्क, आवेदन तरिका — सबै तपाईंको लागि उजागर गरिएको।',
    },
    {
      num: '02',
      titleEn: 'Personalized to your post',
      titleNe: 'तपाईंको पद अनुसार व्यक्तिगत',
      descEn: 'Pick your category and post once. See only notices that matter to you — Nayak Subba, Police Inspector, Staff Nurse, whatever you are preparing for.',
      descNe: 'आफ्नो श्रेणी र पद एक पटक छान्नुहोस्। तपाईंलाई चाहिने सूचनाहरू मात्र देख्नुहोस् — नायक सुब्बा, प्रहरी निरीक्षक, स्टाफ नर्स, तपाईंले तयारी गरिरहेको जुनसुकै।',
      subEn: 'Save bookmarks that sync across all your devices. Your dashboard shows upcoming deadlines at a glance.',
      subNe: 'बुकमार्कहरू सबै उपकरणहरूमा सिन्क हुन्छन्। ड्यासबोर्डमा आउने म्यादहरू एकै नजरमा देख्नुहोस्।',
    },
    {
      num: '03',
      titleEn: 'Covering 30+ government websites',
      titleNe: '३०+ सरकारी वेबसाइटहरू समावेश',
      descEn: 'Loksewa Aayog, Teacher Service Commission, Nepal Police, Rastriya Banijya Bank, Ministry of Health, and 25 more. You never miss a notice.',
      descNe: 'लोकसेवा आयोग, शिक्षक सेवा आयोग, नेपाल प्रहरी, राष्ट्रिय व्यापार बैंक, स्वास्थ्य मन्त्रालय, र २५ भन्दा बढी। तपाईं कुनै सूचना नगुमाउनुहुन्।',
      subEn: 'Syllabus PDFs kept up-to-date. Search across all notices instantly.',
      subNe: 'पाठ्यक्रम PDF हरू सधैं अपडेट। सबै सूचनाहरूमा तुरुन्त खोज्नुहोस्।',
    },
  ]

  return (
    <section className="section" id="features">
      <div className="container">
        <div className="eyebrow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          <span className="lang-en">Why this exists</span>
          <span className="lang-ne">किन यो अवस्थित छ</span>
        </div>
        <h2 className="section-title" style={{ marginBottom: 4 }}>
          <span className="lang-en">Loksewa aspirants check 10+ sites every morning. That&apos;s the problem.</span>
          <span className="lang-ne">लोकसेवा आकांक्षीहरू हरेक बिहान १० भन्दा बढी साइटहरू जाँच गर्छन्। त्यो समस्या हो।</span>
        </h2>
        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-num">
              <div className="num">{f.num}</div>
              <div className="body">
                <h3><span className="lang-en">{f.titleEn}</span><span className="lang-ne">{f.titleNe}</span></h3>
                <p><span className="lang-en">{f.descEn}</span><span className="lang-ne">{f.descNe}</span></p>
                <div className="sub"><span className="lang-en">{f.subEn}</span><span className="lang-ne">{f.subNe}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
