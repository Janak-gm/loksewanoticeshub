'use client'

import { useLoko } from '@/lib/LokoContext'

export default function FAQPage() {
  const { lang } = useLoko()

  const faqs = [
    {
      q: lang === 'en' ? 'What is Loksewa Notice Hub?' : 'लोकसेवा नोटिस हब के हो?',
      a: lang === 'en'
        ? 'Loksewa Notice Hub collects government job notices, exam results, admit cards, and syllabus updates from 30+ Nepali government websites into one place. Each notice is summarized in both Nepali and English so you can read the key points in seconds.'
        : 'लोकसेवा नोटिस हबले ३० भन्दा बढी नेपाली सरकारी वेबसाइटहरूबाट सरकारी जागिर सूचनाहरू, परीक्षा नतिजाहरू, प्रवेशपत्रहरू, र पाठ्यक्रम अपडेटहरू एकै ठाउँमा ल्याउँछ। प्रत्येक सूचना नेपाली र अंग्रेजी दुवैमा सारांशित गरिएको हुन्छ, ताकि तपाईंले केही सेकेन्डमा मुख्य कुरा पढ्न सक्नुहुन्छ।',
    },
    {
      q: lang === 'en' ? 'Is this service free?' : 'यो सेवा नि:शुल्क छ?',
      a: lang === 'en'
        ? 'Yes, browsing all notices is completely free. Creating an account is also free and gives you access to personalized feeds, bookmarks, and notifications.'
        : 'हो, सबै सूचनाहरू हेर्नु पूर्ण रूपमा नि:शुल्क छ। खाता सिर्जना गर्नु पनि नि:शुल्क छ र यसले तपाईंलाई व्यक्तिगत फिड, बुकमार्क, र सूचनाहरूमा पहुँच दिन्छ।',
    },
    {
      q: lang === 'en' ? 'How often are notices updated?' : 'सूचनाहरू कति पटक अद्यावधिक हुन्छन्?',
      a: lang === 'en'
        ? 'We regularly check all 30+ government websites for new or updated notices. When something new is found, it is summarized and added to the platform so you never miss an update.'
        : 'हामी नियमित रूपमा सबै ३० भन्दा बढी सरकारी वेबसाइटहरूमा नयाँ वा अद्यावधिक सूचनाहरूको जाँच गर्छौं। केही नयाँ पाइएमा यसलाई सारांशित गरी प्लेटफर्ममा थपिन्छ, ताकि तपाईं कुनै अपडेट नगुमाउनुहुन्।',
    },
    {
      q: lang === 'en' ? 'Is this affiliated with the Nepal government?' : 'के यो नेपाल सरकारसँग सम्बद्ध छ?',
      a: lang === 'en'
        ? 'No. Loksewa Notice Hub is an independent, community-driven project. We are not affiliated with any government agency. We simply collect publicly available information to make it more accessible.'
        : 'होइन। लोकसेवा नोटिस हब एक स्वतन्त्र, सामुदायिक-संचालित परियोजना हो। हामी कुनै सरकारी निकायसँग सम्बद्ध छैनौं। हामी केवल सार्वजनिक रूपमा उपलब्ध जानकारीलाई अझ पहुँचयोग्य बनाउन एकै ठाउँमा ल्याउँछौं।',
    },
    {
      q: lang === 'en' ? 'How do I create an account?' : 'म कसरी खाता सिर्जना गर्न सक्छु?',
      a: lang === 'en'
        ? 'Click the "Create your free account" button, sign up with your email or Google account, then select the category and specific post you are preparing for. Your feed will be personalized from that point onward.'
        : '"खाता खोल्नुहोस्" बटनमा क्लिक गर्नुहोस्, आफ्नो इमेल वा Google खाताबाट साइन अप गर्नुहोस्, त्यसपछि तपाईं तयारी गरिरहेको श्रेणी र विशिष्ट पद चयन गर्नुहोस्। तपाईंको फिड त्यस बिन्दुदेखि व्यक्तिगत हुनेछ।',
    },
    {
      q: lang === 'en' ? 'Can I download syllabus PDFs?' : 'के म पाठ्यक्रम PDF डाउनलोड गर्न सक्छु?',
      a: lang === 'en'
        ? 'Yes, each syllabus listing has a download button. You can preview the PDF online or download it for offline study. Syllabuses are kept separate from notices for easy browsing.'
        : 'हो, प्रत्येक पाठ्यक्रम सूचीमा डाउनलोड बटन छ। तपाईं PDF अनलाइन हेर्न सक्नुहुन्छ वा अफलाइन अध्ययनको लागि डाउनलोड गर्न सक्नुहुन्छ। पाठ्यक्रमहरू सूचनाहरूभन्दा छुट्टै राखिएको छ, जसले हेर्न सजिलो बनाउँछ।',
    },
    {
      q: lang === 'en' ? 'How do I contact support?' : 'म कसरी समर्थनलाई सम्पर्क गर्न सक्छु?',
      a: lang === 'en'
        ? 'Visit our <a href="/contact" style="color:var(--accent);font-weight:600">Contact page</a> to send us an email or find us on GitHub.'
        : 'हामीलाई इमेल पठाउन वा GitHub मा फेला पार्न हाम्रो <a href="/contact" style="color:var(--accent);font-weight:600">सम्पर्क पृष्ठ</a> मा जानुहोस्।',
    },
  ]

  return (
    <div className="container" style={{ paddingTop: 'calc(var(--nav-h) + var(--s-4))', paddingBottom: 'var(--s-16)' }}>
      <div style={{ maxWidth: 640 }}>
        <h1 style={{ fontFamily: 'var(--display)', fontWeight: 700, fontSize: '2rem', marginBottom: 32, color: 'var(--text)' }}>
          <span className="lang-en">Frequently Asked Questions</span>
          <span className="lang-ne">प्रायः सोधिने प्रश्नहरू</span>
        </h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {faqs.map((faq, i) => (
            <div key={i} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'var(--text)' }}>{faq.q}</div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-2)', lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: faq.a }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
