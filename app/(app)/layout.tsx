import { NavbarMarketing } from '@/components/layout/NavbarMarketing'
import { FooterMarketing } from '@/components/layout/FooterMarketing'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavbarMarketing />
      <main className="app-main">{children}</main>
      <FooterMarketing />
    </>
  )
}
