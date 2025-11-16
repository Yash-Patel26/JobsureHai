import Link from 'next/link'
import { Briefcase } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-blue-200/50 bg-gradient-to-br from-white via-blue-50/30 to-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <Briefcase className="h-6 w-6 text-blue-600 group-hover:text-blue-700 transition-colors" />
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">JobSure</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Connecting talented job seekers with amazing opportunities.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-blue-900">For Job Seekers</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/jobs" className="text-muted-foreground hover:text-blue-600 transition-colors">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link href="/profile" className="text-muted-foreground hover:text-blue-600 transition-colors">
                  Create Profile
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-blue-900">For Employers</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/portal" className="text-muted-foreground hover:text-blue-600 transition-colors">
                  Company Portal
                </Link>
              </li>
              <li>
                <Link href="/portal/signup" className="text-muted-foreground hover:text-blue-600 transition-colors">
                  Post a Job
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4 text-blue-900">Support</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-blue-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-blue-600 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-blue-200/50 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} JobSure. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

