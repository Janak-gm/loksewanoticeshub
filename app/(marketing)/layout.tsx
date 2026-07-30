import { NavbarMarketing } from '@/components/layout/NavbarMarketing'
import { FooterMarketing } from '@/components/layout/FooterMarketing'

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavbarMarketing />
      <main id="main-content">{children}</main>
      <FooterMarketing />
    </>
  )
}
