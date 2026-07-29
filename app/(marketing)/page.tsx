import type { Metadata } from 'next'
import { HeroSection } from '@/components/landing/HeroSection'
import { NoticeList } from '@/components/notices/NoticeList'
import { FeatureGrid } from '@/components/landing/FeatureGrid'
import { HowItWorks } from '@/components/landing/HowItWorks'
import { CTASection } from '@/components/landing/CTASection'
import { Marquee } from '@/components/ui/Marquee'
import { ScrollReveal } from '@/components/effects/ScrollReveal'

export const metadata: Metadata = {
  title: 'Loksewa Notice Hub',
  description: 'Track Loksewa (Public Service Commission) notices, exam results, admit cards, and syllabus from 30+ Nepali government websites in one place.',
  openGraph: {
    title: 'Loksewa Notice Hub',
    description: 'Track Loksewa (Public Service Commission) notices, exam results, admit cards, and syllabus from 30+ Nepali government websites in one place.',
    type: 'website',
  },
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <NoticeList preview />
      <Marquee />
      <FeatureGrid />
      <ScrollReveal><HowItWorks /></ScrollReveal>
      <ScrollReveal><CTASection /></ScrollReveal>
    </>
  )
}
