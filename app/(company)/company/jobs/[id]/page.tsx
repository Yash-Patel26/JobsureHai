'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/auth-context'
import { Job } from '@/lib/types'
import { getJob, updateJob, deleteJob } from '@/lib/api/jobs'
import { getCompanyByUserId } from '@/lib/api/company'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { SkillTag } from '@/components/skill-tag'
import { StatusBadge } from '@/components/status-badge'
import { StatsCard } from '@/components/stats-card'
import { Skeleton } from '@/components/ui/skeleton'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Plus, Eye, FileText } from 'lucide-react'
import { EXPERIENCE_LEVELS, JOB_TYPES, EMPLOYMENT_TYPES } from '@/lib/constants'
import { getJobApplications } from '@/lib/api/applications'

export default function EditJobPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [job, setJob] = useState<Job | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [applicationsCount, setApplicationsCount] = useState(0)
  const [newResponsibility, setNewResponsibility] = useState('')
  const [newSkill, setNewSkill] = useState('')
  const [deleteDialog, setDeleteDialog] = useState(false)

  useEffect(() => {
    if (params.id) {
      loadJob()
    }
  }, [params.id])

  const loadJob = async () => {
    setLoading(true)
    const data = await getJob(params.id as string)
    if (data) {
      setJob(data)
      const apps = await getJobApplications(data.id)
      setApplicationsCount(apps.length)
    }
    setLoading(false)
  }

  const handleSave = async () => {
    if (!job) return
    setSaving(true)
    await updateJob(job.id, job)
    setSaving(false)
  }

  const handleDelete = async () => {
    if (!job) return
    await deleteJob(job.id)
    router.push('/portal/jobs')
  }

  const addResponsibility = () => {
    if (!job || !newResponsibility.trim()) return
    setJob({
      ...job,
      responsibilities: [...job.responsibilities, newResponsibility.trim()],
    })
    setNewResponsibility('')
  }

  const removeResponsibility = (index: number) => {
    if (!job) return
    setJob({
      ...job,
      responsibilities: job.responsibilities.filter((_, i) => i !== index),
    })
  }

  const addSkill = () => {
    if (!job || !newSkill.trim() || job.skills.includes(newSkill.trim())) return
    setJob({
      ...job,
      skills: [...job.skills, newSkill.trim()],
    })
    setNewSkill('')
  }

  const removeSkill = (skill: string) => {
    if (!job) return
    setJob({
      ...job,
      skills: job.skills.filter((s) => s !== skill),
    })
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
        <Card className="bg-gradient-to-br from-white via-blue-50/40 to-blue-100/30 border-blue-200/50">
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">Job not found</p>
              <Button onClick={() => router.push('/portal/jobs')} className="mt-4">
              Back to Jobs
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2">
          <Card className="bg-gradient-to-br from-white via-blue-50/40 to-blue-100/30 border-blue-200/50 shadow-blue-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-blue-900">Edit Job</CardTitle>
                <StatusBadge status={job.status} />
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Job Title</Label>
                <Input
                  id="title"
                  value={job.title}
                  onChange={(e) => setJob({ ...job, title: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={job.description}
                  onChange={(e) => setJob({ ...job, description: e.target.value })}
                  rows={6}
                />
              </div>

              <div className="space-y-2">
                <Label>Responsibilities</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={newResponsibility}
                    onChange={(e) => setNewResponsibility(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addResponsibility())}
                    placeholder="Add a responsibility"
                  />
                  <Button type="button" onClick={addResponsibility}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <ul className="list-disc list-inside space-y-1">
                  {job.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-center justify-between">
                      <span>{resp}</span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeResponsibility(i)}
                      >
                        Remove
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <Label>Skills</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                    placeholder="Add a skill"
                  />
                  <Button type="button" onClick={addSkill}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <SkillTag
                      key={skill}
                      skill={skill}
                      onRemove={() => removeSkill(skill)}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={job.location}
                    onChange={(e) => setJob({ ...job, location: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="experience">Experience Level</Label>
                  <Select
                    value={job.experience_level}
                    onValueChange={(value) => setJob({ ...job, experience_level: value })}
                  >
                    <SelectTrigger id="experience">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {EXPERIENCE_LEVELS.map((level) => (
                        <SelectItem key={level} value={level}>
                          {level.charAt(0).toUpperCase() + level.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="job_type">Job Type</Label>
                  <Select
                    value={job.job_type}
                    onValueChange={(value: any) => setJob({ ...job, job_type: value })}
                  >
                    <SelectTrigger id="job_type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {JOB_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="employment_type">Employment Type</Label>
                  <Select
                    value={job.employment_type}
                    onValueChange={(value: any) => setJob({ ...job, employment_type: value })}
                  >
                    <SelectTrigger id="employment_type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {EMPLOYMENT_TYPES.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="salary_min">Min Salary</Label>
                  <Input
                    id="salary_min"
                    type="number"
                    value={job.salary_min || ''}
                    onChange={(e) =>
                      setJob({ ...job, salary_min: e.target.value ? parseInt(e.target.value) : undefined })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="salary_max">Max Salary</Label>
                  <Input
                    id="salary_max"
                    type="number"
                    value={job.salary_max || ''}
                    onChange={(e) =>
                      setJob({ ...job, salary_max: e.target.value ? parseInt(e.target.value) : undefined })
                    }
                  />
                </div>
              </div>

              <div className="flex justify-end gap-4">
                <Button variant="outline" onClick={() => router.push('/portal/jobs')}>
                  Cancel
                </Button>
                <Button variant="destructive" onClick={() => setDeleteDialog(true)}>
                  Delete
                </Button>
                <Button onClick={handleSave} disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <StatsCard
            title="Views"
            value={job.views || 0}
            icon={Eye}
          />
          <StatsCard
            title="Applications"
            value={applicationsCount}
            icon={FileText}
          />
        </div>
      </div>

      <Dialog open={deleteDialog} onOpenChange={setDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Job</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this job? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialog(false)}>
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

