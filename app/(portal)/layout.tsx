import { PortalNavbar } from '@/components/portal-navbar'
import { Footer } from '@/components/footer'

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-blue-50/20 to-white">
      <PortalNavbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

