'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { Application } from '@/lib/types'
import { getCompanyByUserId } from '@/lib/api/company'
import { getCompanyApplications, updateApplicationStatus } from '@/lib/api/applications'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { StatusBadge } from '@/components/status-badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { Mail, FileText, User } from 'lucide-react'
import { APPLICATION_STATUSES } from '@/lib/constants'
import { formatDate } from '@/lib/utils'
import { getUserById } from '@/lib/api/auth'

export default function CompanyApplicationsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [applications, setApplications] = useState<Application[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null)
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [jobFilter, setJobFilter] = useState<string>('all')
  const [notes, setNotes] = useState('')
  const [updating, setUpdating] = useState(false)
  const [userEmails, setUserEmails] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!user || user.role !== 'company') {
      router.push('/portal/login')
      return
    }
    loadApplications()
  }, [user, statusFilter, jobFilter])

  const loadApplications = async () => {
    if (!user) return
    setLoading(true)
    const company = await getCompanyByUserId(user.id)
    if (company) {
      const data = await getCompanyApplications(company.id)
      let filtered = data
      if (statusFilter !== 'all') {
        filtered = filtered.filter((app) => app.status === statusFilter)
      }
      if (jobFilter !== 'all') {
        filtered = filtered.filter((app) => app.job_id === jobFilter)
      }
      setApplications(filtered)
      
      // Load user emails for display
      const emailMap: Record<string, string> = {}
      await Promise.all(
        filtered.map(async (app) => {
          if (app.user_id && !emailMap[app.user_id]) {
            const userData = await getUserById(app.user_id)
            if (userData) {
              emailMap[app.user_id] = userData.email
            }
          }
        })
      )
      setUserEmails(emailMap)
    }
    setLoading(false)
  }

  const handleStatusUpdate = async (applicationId: string, newStatus: Application['status']) => {
    setUpdating(true)
    await updateApplicationStatus(applicationId, newStatus, notes)
    await loadApplications()
    setUpdating(false)
    setSelectedApplication(null)
  }

  const openApplication = (application: Application) => {
    setSelectedApplication(application)
    setNotes(application.notes || '')
  }

  const uniqueJobs = Array.from(
    new Set(applications.map((app) => app.job?.id).filter((id): id is string => Boolean(id)))
  )

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Application Inbox</h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Label htmlFor="status-filter">Status:</Label>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger id="status-filter" className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                {APPLICATION_STATUSES.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status.charAt(0).toUpperCase() + status.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Label htmlFor="job-filter">Job:</Label>
            <Select value={jobFilter} onValueChange={setJobFilter}>
              <SelectTrigger id="job-filter" className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Jobs</SelectItem>
                {uniqueJobs.map((jobId) => {
                  const job = applications.find((app) => app.job_id === jobId)?.job
                  return (
                    <SelectItem key={jobId} value={jobId}>
                      {job?.title || 'Unknown Job'}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-24" />
          ))}
        </div>
      ) : applications.length === 0 ? (
        <Card className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/30 border-blue-200/60">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No applications found</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {applications.map((application) => (
            <Card
              key={application.id}
              className="cursor-pointer hover:shadow-lg transition-all bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/30 border-blue-200/60 shadow-md shadow-blue-100/30 hover:scale-[1.01]"
              onClick={() => openApplication(application)}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={application.user?.photo} alt={application.user?.name} />
                    <AvatarFallback>
                      {application.user?.name?.charAt(0) || 'A'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">{application.user?.name || 'Applicant'}</h3>
                        <p className="text-sm text-muted-foreground">{application.job?.title}</p>
                      </div>
                      <StatusBadge status={application.status} />
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground">
                      Applied on {formatDate(application.applied_at)}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={!!selectedApplication} onOpenChange={() => setSelectedApplication(null)}>
        {selectedApplication && (
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Application Details</DialogTitle>
              <DialogDescription>
                Review applicant information and manage application status
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={selectedApplication.user?.photo} alt={selectedApplication.user?.name} />
                  <AvatarFallback>
                    {selectedApplication.user?.name?.charAt(0) || 'A'}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold text-lg">{selectedApplication.user?.name || 'Applicant'}</h3>
                  <p className="text-sm text-muted-foreground">
                    {userEmails[selectedApplication.user_id] || 'Email not available'}
                  </p>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-semibold mb-2">Job Applied For</h4>
                <p>{selectedApplication.job?.title}</p>
              </div>

              {selectedApplication.cover_letter && (
                <div>
                  <h4 className="font-semibold mb-2">Cover Letter</h4>
                  <p className="text-sm text-muted-foreground whitespace-pre-line">
                    {selectedApplication.cover_letter}
                  </p>
                </div>
              )}

              <div>
                <h4 className="font-semibold mb-2">Resume</h4>
                <Button variant="outline" asChild>
                  <a href={selectedApplication.resume_url} target="_blank" rel="noopener noreferrer">
                    <FileText className="mr-2 h-4 w-4" />
                    View Resume
                  </a>
                </Button>
              </div>

              <Separator />

              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add internal notes about this applicant..."
                  rows={4}
                />
              </div>

              <div>
                <Label htmlFor="status">Update Status</Label>
                <Select
                  value={selectedApplication.status}
                  onValueChange={(value: Application['status']) =>
                    handleStatusUpdate(selectedApplication.id, value)
                  }
                >
                  <SelectTrigger id="status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {APPLICATION_STATUSES.map((status) => (
                      <SelectItem key={status} value={status}>
                        {status.charAt(0).toUpperCase() + status.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Button 
                  variant="outline" 
                  asChild
                  disabled={!userEmails[selectedApplication.user_id]}
                >
                  <a href={userEmails[selectedApplication.user_id] ? `mailto:${userEmails[selectedApplication.user_id]}` : '#'}>
                    <Mail className="mr-2 h-4 w-4" />
                    Contact Candidate
                  </a>
                </Button>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setSelectedApplication(null)}>
                Close
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}

