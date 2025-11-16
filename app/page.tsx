import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Briefcase, Search, FileText, TrendingUp } from 'lucide-react'

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative container mx-auto px-4 py-20 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-blue-100/30 -z-10"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl -z-10"></div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 bg-clip-text text-transparent">
          Find Your Dream Job Today
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Connect with top companies and discover opportunities that match your skills and passion.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/jobs">
            <Button size="lg" className="shadow-blue-lg hover:shadow-blue-lg hover:scale-105 transition-transform">Browse Jobs</Button>
          </Link>
          <Link href="/auth/signup">
            <Button size="lg" variant="outline" className="border-blue-300 hover:bg-blue-50 hover:border-blue-400">Get Started</Button>
          </Link>
        </div>
        <div className="mt-4">
          <Link href="/portal">
            <Button size="lg" variant="ghost" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">For Employers →</Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-blue-900">Why Choose JobSure?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="hover:shadow-blue-lg transition-all hover:scale-105 border-blue-200/50 bg-gradient-to-br from-white via-blue-50/50 to-blue-100/40">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center mb-4 shadow-sm">
                <Search className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle className="text-blue-900">Smart Job Search</CardTitle>
              <CardDescription>
                Find jobs that match your skills, experience, and preferences with our advanced search filters.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="hover:shadow-blue-lg transition-all hover:scale-105 border-blue-200/50 bg-gradient-to-br from-white via-blue-50/50 to-blue-100/40">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center mb-4 shadow-sm">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle className="text-blue-900">Resume Builder</CardTitle>
              <CardDescription>
                Create professional resumes with our easy-to-use builder and multiple ATS-friendly templates.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="hover:shadow-blue-lg transition-all hover:scale-105 border-blue-200/50 bg-gradient-to-br from-white via-blue-50/50 to-blue-100/40">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center mb-4 shadow-sm">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle className="text-blue-900">Track Applications</CardTitle>
              <CardDescription>
                Monitor your application status and stay organized throughout your job search journey.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-blue-50 via-blue-100/30 to-white py-16 border-y border-blue-200/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-blue-900">Ready to Start Your Journey?</h2>
          <p className="text-muted-foreground mb-8">
            Join thousands of job seekers who have found their dream jobs through JobSure.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/auth/signup">
              <Button size="lg" className="shadow-blue-lg hover:shadow-blue-lg hover:scale-105 transition-transform">Create Your Account</Button>
            </Link>
            <Link href="/portal">
              <Button size="lg" variant="outline" className="border-blue-300 hover:bg-blue-50 hover:border-blue-400">Are you an Employer? Post Jobs</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
