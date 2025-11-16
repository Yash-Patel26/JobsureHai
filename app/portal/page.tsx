import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Building2, Briefcase, Users, TrendingUp, CheckCircle2 } from 'lucide-react'

export default function PortalLanding() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="mb-6">
          <Building2 className="h-16 w-16 mx-auto text-primary mb-4" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Find the Best Talent for Your Team
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Post jobs, manage applications, and connect with qualified candidates. Join thousands of companies hiring on JobSure.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/portal/signup">
            <Button size="lg">Get Started Free</Button>
          </Link>
          <Link href="/portal/login">
            <Button size="lg" variant="outline">Log In</Button>
          </Link>
        </div>
        <div className="mt-4">
          <Link href="/jobs">
            <Button size="lg" variant="ghost">View Job Board →</Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose JobSure Portal?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/30 border-blue-200/60">
            <CardHeader>
              <Briefcase className="h-10 w-10 mb-4 text-primary" />
              <CardTitle>Post Jobs Instantly</CardTitle>
              <CardDescription>
                Create and publish job postings in minutes. Reach thousands of qualified candidates.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/30 border-blue-200/60">
            <CardHeader>
              <Users className="h-10 w-10 mb-4 text-primary" />
              <CardTitle>Manage Applications</CardTitle>
              <CardDescription>
                Review applicants, track status, and communicate with candidates all in one place.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/30 border-blue-200/60">
            <CardHeader>
              <TrendingUp className="h-10 w-10 mb-4 text-primary" />
              <CardTitle>Track Performance</CardTitle>
              <CardDescription>
                Monitor job views, application rates, and hiring metrics with detailed analytics.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-muted py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Everything You Need to Hire</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">Easy Job Posting</h3>
                <p className="text-muted-foreground">
                  Create detailed job postings with all the information candidates need. No complicated forms.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">Application Management</h3>
                <p className="text-muted-foreground">
                  Organize and filter applications by status, job, or date. Never miss a great candidate.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">Candidate Profiles</h3>
                <p className="text-muted-foreground">
                  View complete candidate profiles, resumes, and cover letters in one place.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle2 className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">Direct Communication</h3>
                <p className="text-muted-foreground">
                  Contact candidates directly via email. Streamline your hiring process.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Start Hiring?</h2>
        <p className="text-muted-foreground mb-8">
          Join companies that trust JobSure to find their next great hire.
        </p>
        <Link href="/portal/signup">
          <Button size="lg">Create Company Account</Button>
        </Link>
      </section>
    </div>
  )
}

