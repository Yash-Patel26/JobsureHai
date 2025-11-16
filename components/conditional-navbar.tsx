'use client'

import { usePathname } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Navbar } from '@/components/navbar'
import { PortalNavbar } from '@/components/portal-navbar'

export function ConditionalNavbar() {
  const pathname = usePathname()
  const { user } = useAuth()
  const isPortalRoute = pathname?.startsWith('/portal')

  // Show PortalNavbar for portal routes
  if (isPortalRoute) {
    return <PortalNavbar />
  }

  // Show regular Navbar for main site routes
  return <Navbar />
}

