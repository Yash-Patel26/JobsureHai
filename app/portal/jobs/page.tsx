'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { Job } from '@/lib/types'
import { getCompanyJobs, deleteJob } from '@/lib/api/jobs'
import { getCompanyByUserId } from '@/lib/api/company'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StatusBadge } from '@/components/status-badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Plus, Edit, Trash2, Eye } from 'lucide-react'
import Link from 'next/link'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function CompanyJobsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; jobId: string | null }>({
    open: false,
    jobId: null,
  })

  useEffect(() => {
    if (!user || user.role !== 'company') {
      router.push('/portal/login')
      return
    }
    loadJobs()
  }, [user, statusFilter])

  const loadJobs = async () => {
    if (!user) return
    setLoading(true)
      const company = await getCompanyByUserId(user.id)
      if (company) {
        const data = await getCompanyJobs(company.id)
      let filtered = data
      if (statusFilter !== 'all') {
        filtered = data.filter((job) => job.status === statusFilter)
      }
      setJobs(filtered)
    }
    setLoading(false)
  }

  const handleDelete = async () => {
    if (!deleteDialog.jobId) return
    await deleteJob(deleteDialog.jobId)
    setDeleteDialog({ open: false, jobId: null })
    loadJobs()
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Job Postings</h1>
          <p className="text-muted-foreground">Manage your job listings</p>
        </div>
        <Link href="/portal/jobs/new">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Post New Job
          </Button>
        </Link>
      </div>

      <div className="mb-4 flex items-center gap-4">
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="closed">Closed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <Card className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/30 border-blue-200/60">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground mb-4">No jobs found</p>
            <Link href="/portal/jobs/new">
              <Button>Post Your First Job</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <Card key={job.id} className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/30 border-blue-200/60 shadow-md shadow-blue-100/30 hover:shadow-lg transition-shadow">
              <CardHeader className="bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-t-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{job.location}</span>
                      <span>•</span>
                      <span className="capitalize">{job.job_type}</span>
                      {job.views !== undefined && (
                        <>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            {job.views} views
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <StatusBadge status={job.status} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 mb-4">
                  {job.skills.slice(0, 5).map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                  {job.skills.length > 5 && (
                    <Badge variant="secondary">+{job.skills.length - 5} more</Badge>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Link href={`/portal/jobs/${job.id}`}>
                    <Button variant="outline" size="sm">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setDeleteDialog({ open: true, jobId: job.id })}
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={deleteDialog.open} onOpenChange={(open) => setDeleteDialog({ open, jobId: null })}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Job Posting</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this job posting? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialog({ open: false, jobId: null })}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

