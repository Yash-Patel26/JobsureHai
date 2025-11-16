'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { getCompanyByUserId } from '@/lib/api/company'
import { getCompanyJobs } from '@/lib/api/jobs'
import { getCompanyApplications } from '@/lib/api/applications'
import { StatsCard } from '@/components/stats-card'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Briefcase, FileText, Users, TrendingUp, Plus } from 'lucide-react'
import Link from 'next/link'
import { Job } from '@/lib/types'
import { ApplicationCard } from '@/components/application-card'

export default function CompanyDashboard() {
  const { user } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [activeJobs, setActiveJobs] = useState(0)
  const [totalApplications, setTotalApplications] = useState(0)
  const [recentJobs, setRecentJobs] = useState<Job[]>([])
  const [recentApplications, setRecentApplications] = useState<any[]>([])

  useEffect(() => {
    if (!user || user.role !== 'company') {
      router.push('/portal/login')
      return
    }
    loadDashboardData()
  }, [user])

  const loadDashboardData = async () => {
    if (!user) return
    setLoading(true)
    
    try {
      const company = await getCompanyByUserId(user.id)
      if (company) {
        const jobs = await getCompanyJobs(company.id)
        const applications = await getCompanyApplications(company.id)
        
        setActiveJobs(jobs.filter((j) => j.status === 'active').length)
        setTotalApplications(applications.length)
        setRecentJobs(jobs.slice(0, 3))
        setRecentApplications(applications.slice(0, 5))
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-64" />
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here's an overview of your company.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="Active Jobs"
          value={activeJobs}
          icon={Briefcase}
          description="Currently posted"
        />
        <StatsCard
          title="Total Applications"
          value={totalApplications}
          icon={FileText}
          description="All time"
        />
        <StatsCard
          title="This Month"
          value={12}
          icon={TrendingUp}
          description="New applications"
        />
        <StatsCard
          title="Response Rate"
          value="85%"
          icon={Users}
          description="Average"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        <Card className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/30 border-blue-200/60 shadow-lg shadow-blue-100/40">
          <CardHeader className="bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Jobs</CardTitle>
                <CardDescription>Your latest job postings</CardDescription>
              </div>
              <Link href="/portal/jobs/new">
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Post Job
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {recentJobs.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                No jobs posted yet. <Link href="/portal/jobs/new" className="text-primary hover:underline">Post your first job</Link>
              </p>
            ) : (
              <div className="space-y-4">
                {recentJobs.map((job) => (
                  <div key={job.id} className="flex items-center justify-between p-4 border rounded-lg bg-gradient-to-r from-blue-50/50 to-white hover:from-blue-100/50 transition-colors">
                    <div>
                      <h3 className="font-semibold">{job.title}</h3>
                      <p className="text-sm text-muted-foreground">{job.location}</p>
                    </div>
                    <Link href={`/portal/jobs/${job.id}`}>
                      <Button variant="outline" size="sm">View</Button>
                    </Link>
                  </div>
                ))}
                <Link href="/portal/jobs">
                  <Button variant="ghost" className="w-full">View All Jobs</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/30 border-blue-200/60 shadow-lg shadow-blue-100/40">
          <CardHeader className="bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Applications</CardTitle>
                <CardDescription>Latest applicant submissions</CardDescription>
              </div>
              <Link href="/portal/applications">
                <Button variant="outline" size="sm">View All</Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent>
            {recentApplications.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No applications yet</p>
            ) : (
              <div className="space-y-4">
                {recentApplications.map((app) => (
                  <div key={app.id} className="flex items-center justify-between p-4 border rounded-lg bg-gradient-to-r from-blue-50/50 to-white hover:from-blue-100/50 transition-colors">
                    <div>
                      <h3 className="font-semibold">{app.user?.name || 'Applicant'}</h3>
                      <p className="text-sm text-muted-foreground">{app.job?.title}</p>
                    </div>
                    <Link href="/portal/applications">
                      <Button variant="outline" size="sm">Review</Button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="flex gap-4">
        <Link href="/portal/jobs/new">
          <Button size="lg">
            <Plus className="mr-2 h-4 w-4" />
            Post a New Job
          </Button>
        </Link>
        <Link href="/portal/applications">
          <Button variant="outline" size="lg">
            View Applications
          </Button>
        </Link>
      </div>
    </div>
  )
}

