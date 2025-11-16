'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Job } from '@/lib/types'
import { getJob } from '@/lib/api/jobs'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAuth } from '@/contexts/auth-context'
import { formatCurrency, formatDate } from '@/lib/utils'
import { MapPin, Briefcase, DollarSign, Calendar, Share2, CheckCircle2 } from 'lucide-react'
import { createApplication } from '@/lib/api/applications'
import { getResumes, ResumeFile } from '@/lib/api/resume'

export default function JobDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [job, setJob] = useState<Job | null>(null)
  const [loading, setLoading] = useState(true)
  const [showApplyDialog, setShowApplyDialog] = useState(false)
  const [resumes, setResumes] = useState<ResumeFile[]>([])
  const [selectedResume, setSelectedResume] = useState('')
  const [coverLetter, setCoverLetter] = useState('')
  const [applying, setApplying] = useState(false)
  const [applied, setApplied] = useState(false)

  useEffect(() => {
    if (params.id) {
      loadJob()
    }
  }, [params.id])

  useEffect(() => {
    if (showApplyDialog && user) {
      loadResumes()
    }
  }, [showApplyDialog, user])

  const loadJob = async () => {
    setLoading(true)
    const data = await getJob(params.id as string)
    setJob(data)
    setLoading(false)
  }

  const loadResumes = async () => {
    if (user) {
      const data = await getResumes(user.id)
      setResumes(data)
      if (data.length > 0) {
        setSelectedResume(data[0].id)
      }
    }
  }

  const handleApply = async () => {
    if (!user || !selectedResume) return

    setApplying(true)
    const resume = resumes.find((r) => r.id === selectedResume)
    if (resume && job) {
      await createApplication(job.id, user.id, resume.url, coverLetter)
      setApplied(true)
      setShowApplyDialog(false)
    }
    setApplying(false)
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-96" />
      </div>
    )
  }

  if (!job) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">Job not found</p>
            <Button onClick={() => router.push('/jobs')} className="mt-4">
              Back to Jobs
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {applied && (
        <Card className="mb-6 border-green-500 bg-green-50">
          <CardContent className="py-4 flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-600" />
            <p className="text-green-800">Application submitted successfully!</p>
          </CardContent>
        </Card>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-gradient-to-br from-white via-blue-50/40 to-blue-100/30 border-blue-200/50 shadow-blue-lg">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4 mb-6">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={job.company?.logo} alt={job.company?.name} />
                  <AvatarFallback>{job.company?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h1 className="text-2xl font-bold mb-2 text-blue-900">{job.title}</h1>
                  <p className="text-lg text-muted-foreground">{job.company?.name}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Briefcase className="h-4 w-4 text-blue-600" />
                  <span className="capitalize">{job.job_type}</span>
                </div>
                {job.salary_min && job.salary_max && (
                  <div className="flex items-center gap-2 text-sm">
                    <DollarSign className="h-4 w-4 text-blue-600" />
                    <span>
                      {formatCurrency(job.salary_min)} - {formatCurrency(job.salary_max)}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <span>{formatDate(job.created_at)}</span>
                </div>
              </div>

              <Separator className="mb-6" />

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p className="text-muted-foreground whitespace-pre-line">{job.description}</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Responsibilities</h3>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    {job.responsibilities.map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold mb-2 text-blue-900">Required Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-blue-200">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-white via-blue-50/40 to-blue-100/30 border-blue-200/50 shadow-blue-lg">
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-4 text-blue-900">Company Information</h3>
              <div className="flex items-center gap-4 mb-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={job.company?.logo} alt={job.company?.name} />
                  <AvatarFallback>{job.company?.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{job.company?.name}</p>
                  {job.company?.website && (
                    <a
                      href={job.company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline"
                    >
                      Visit Website
                    </a>
                  )}
                </div>
              </div>
              {job.company?.description && (
                <p className="text-sm text-muted-foreground">{job.company.description}</p>
              )}
            </CardContent>
          </Card>

          <div className="flex flex-col gap-2">
            {user ? (
              <Button onClick={() => setShowApplyDialog(true)} className="w-full" size="lg">
                Apply Now
              </Button>
            ) : (
              <Button onClick={() => router.push('/auth/login')} className="w-full" size="lg">
                Log In to Apply
              </Button>
            )}
            <Button variant="outline" className="w-full">
              <Share2 className="mr-2 h-4 w-4" />
              Share
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={showApplyDialog} onOpenChange={setShowApplyDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Apply for {job.title}</DialogTitle>
            <DialogDescription>
              Select your resume and add an optional cover letter.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="resume">Resume</Label>
              <Select value={selectedResume} onValueChange={setSelectedResume}>
                <SelectTrigger id="resume">
                  <SelectValue placeholder="Select a resume" />
                </SelectTrigger>
                <SelectContent>
                  {resumes.map((resume) => (
                    <SelectItem key={resume.id} value={resume.id}>
                      {resume.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="coverLetter">Cover Letter (Optional)</Label>
              <Textarea
                id="coverLetter"
                placeholder="Tell us why you're a great fit for this position..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                rows={6}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowApplyDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleApply} disabled={applying || !selectedResume}>
              {applying ? 'Submitting...' : 'Submit Application'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

