'use client'

import Link from 'next/link'
import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Building2, LogOut, LayoutDashboard, FileText, Users, ArrowLeft } from 'lucide-react'

export function PortalNavbar() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    await logout()
    router.push('/portal')
  }

  return (
    <nav className="border-b border-blue-200/50 bg-white/80 backdrop-blur-md shadow-blue sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/portal" className="flex items-center gap-2 group">
              <Building2 className="h-6 w-6 text-blue-600 group-hover:text-blue-700 transition-colors" />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">JobSure Portal</span>
            </Link>
            <Link href="/jobs" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-blue-600 transition-colors">
              <ArrowLeft className="h-4 w-4" />
              View Job Board
            </Link>
          </div>

          <div className="flex items-center gap-4">
            {user && user.role === 'company' ? (
              <>
                <Link href="/portal/dashboard">
                  <Button variant="ghost">Dashboard</Button>
                </Link>
                <Link href="/portal/jobs">
                  <Button variant="ghost">Jobs</Button>
                </Link>
                <Link href="/portal/applications">
                  <Button variant="ghost">Applications</Button>
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="" alt={user.email} />
                        <AvatarFallback>{user.email.charAt(0).toUpperCase()}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end">
                    <div className="flex items-center justify-start gap-2 p-2">
                      <div className="flex flex-col space-y-1 leading-none">
                        <p className="font-medium">{user.email}</p>
                        <p className="text-xs text-muted-foreground">Company</p>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/portal/profile" className="cursor-pointer">
                        <Building2 className="mr-2 h-4 w-4" />
                        Company Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/portal/dashboard" className="cursor-pointer">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Link href="/portal/login">
                  <Button variant="outline">Log In</Button>
                </Link>
                <Link href="/portal/signup">
                  <Button>Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

