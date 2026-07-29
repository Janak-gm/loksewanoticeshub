'use client'

export function HowItWorks() {
  const steps = [
    {
      num: '01',
      titleEn: 'Pick your category and post',
      titleNe: 'आफ्नो श्रेणी र पद छान्नुहोस्',
      descEn: 'Choose from Civil Service, Banking, Police, Education, and more. Then select the specific post you\'re preparing for.',
      descNe: 'निजामती सेवा, बैंकिङ, प्रहरी, शिक्षा, र अन्यबाट छान्नुहोस्। त्यसपछि तपाईंले तयारी गरिरहेको विशिष्ट पद चयन गर्नुहोस्।',
    },
    {
      num: '02',
      titleEn: 'We keep you updated',
      titleNe: 'हामी तपाईंलाई अपडेट राख्छौं',
      descEn: 'We monitor government websites for new notices. When a new notice matching your post appears, it shows up in your feed right away.',
      descNe: 'हामी सरकारी वेबसाइटहरूमा नयाँ सूचनाहरूको निगरानी गर्छौं। तपाईंको पदसँग मेल खाने नयाँ सूचना आएपछि तुरुन्तै तपाईंको फिडमा देखिन्छ।',
    },
    {
      num: '03',
      titleEn: 'Read summaries, never miss a deadline',
      titleNe: 'सारांश पढ्नुहोस्, म्याद कहिल्यै नछुटाउनुहोस्',
      descEn: 'Each notice comes with a clear summary in Nepali and English. Key details — posts, deadline, fee, qualification — are highlighted for you.',
      descNe: 'प्रत्येक सूचना नेपाली र अंग्रेजीमा स्पष्ट सारांशको साथ आउँछ। मुख्य विवरणहरू — पद, म्याद, शुल्क, योग्यता — तपाईंको लागि उजागर गरिएको।',
    },
  ]

  return (
    <section className="section section-alt" id="how-it-works">
      <div className="container">
        <div className="eyebrow">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span className="lang-en">How it works</span>
          <span className="lang-ne">यसरी काम गर्छ</span>
        </div>
        <h2 className="section-title">
          <span className="lang-en">Three steps to stay ahead.</span>
          <span className="lang-ne">अगाडि रहन तीन कदम।</span>
        </h2>
        <p className="section-sub">
          <span className="lang-en">From setup to staying informed — it takes two minutes.</span>
          <span className="lang-ne">सेटअप देखि जानकारी रहन — यो दुई मिनेट लाग्छ।</span>
        </p>
        <div className="grid-3">
          {steps.map((s, i) => (
            <div key={i} className="card hiw-card" style={{ cursor: 'default' }}>
              <div className="hiw-num">{s.num}</div>
              <h3 className="hiw-title"><span className="lang-en">{s.titleEn}</span><span className="lang-ne">{s.titleNe}</span></h3>
              <p className="hiw-desc"><span className="lang-en">{s.descEn}</span><span className="lang-ne">{s.descNe}</span></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
