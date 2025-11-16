'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { Job } from '@/lib/types'
import { getCompanyByUserId } from '@/lib/api/company'
import { createJob } from '@/lib/api/jobs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { SkillTag } from '@/components/skill-tag'
import { Plus } from 'lucide-react'
import { EXPERIENCE_LEVELS, JOB_TYPES, EMPLOYMENT_TYPES } from '@/lib/constants'

export default function NewJobPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [job, setJob] = useState<Partial<Job>>({
    title: '',
    description: '',
    responsibilities: [],
    skills: [],
    salary_min: undefined,
    salary_max: undefined,
    location: '',
    experience_level: '',
    job_type: 'remote',
    employment_type: 'full-time',
    status: 'draft',
  })
  const [newResponsibility, setNewResponsibility] = useState('')
  const [newSkill, setNewSkill] = useState('')

  const handleSave = async (publish: boolean) => {
    if (!user) return
    setSaving(true)
    const company = await getCompanyByUserId(user.id)
    if (company) {
      await createJob(company.id, {
        ...job,
        status: publish ? 'active' : 'draft',
      } as any)
      router.push('/portal/jobs')
    }
    setSaving(false)
  }

  const addResponsibility = () => {
    if (newResponsibility.trim()) {
      setJob({
        ...job,
        responsibilities: [...(job.responsibilities || []), newResponsibility.trim()],
      })
      setNewResponsibility('')
    }
  }

  const removeResponsibility = (index: number) => {
    setJob({
      ...job,
      responsibilities: job.responsibilities?.filter((_, i) => i !== index) || [],
    })
  }

  const addSkill = () => {
    if (newSkill.trim() && !job.skills?.includes(newSkill.trim())) {
      setJob({
        ...job,
        skills: [...(job.skills || []), newSkill.trim()],
      })
      setNewSkill('')
    }
  }

  const removeSkill = (skill: string) => {
    setJob({
      ...job,
      skills: job.skills?.filter((s) => s !== skill) || [],
    })
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card className="bg-gradient-to-br from-white via-blue-50/40 to-blue-100/30 border-blue-200/50 shadow-blue-lg">
        <CardHeader>
          <CardTitle className="text-blue-900">Post a New Job</CardTitle>
          <CardDescription>Create a new job posting</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">Job Title *</Label>
            <Input
              id="title"
              value={job.title || ''}
              onChange={(e) => setJob({ ...job, title: e.target.value })}
              placeholder="e.g. Senior Software Engineer"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Job Description *</Label>
            <Textarea
              id="description"
              value={job.description || ''}
              onChange={(e) => setJob({ ...job, description: e.target.value })}
              placeholder="Describe the role and what you're looking for..."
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
              {job.responsibilities?.map((resp, i) => (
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
            <Label>Required Skills</Label>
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
              {job.skills?.map((skill) => (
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
              <Label htmlFor="experience">Experience Level</Label>
              <Select
                value={job.experience_level || ''}
                onValueChange={(value) => setJob({ ...job, experience_level: value })}
              >
                <SelectTrigger id="experience">
                  <SelectValue placeholder="Select level" />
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

            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                value={job.location || ''}
                onChange={(e) => setJob({ ...job, location: e.target.value })}
                placeholder="e.g. San Francisco, CA"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="job_type">Job Type</Label>
              <Select
                value={job.job_type || 'remote'}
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
                value={job.employment_type || 'full-time'}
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
              <Label htmlFor="salary_min">Min Salary ($)</Label>
              <Input
                id="salary_min"
                type="number"
                value={job.salary_min || ''}
                onChange={(e) =>
                  setJob({ ...job, salary_min: e.target.value ? parseInt(e.target.value) : undefined })
                }
                placeholder="50000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="salary_max">Max Salary ($)</Label>
              <Input
                id="salary_max"
                type="number"
                value={job.salary_max || ''}
                onChange={(e) =>
                  setJob({ ...job, salary_max: e.target.value ? parseInt(e.target.value) : undefined })
                }
                placeholder="100000"
              />
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <Button variant="outline" onClick={() => handleSave(false)} disabled={saving}>
              Save as Draft
            </Button>
            <Button onClick={() => handleSave(true)} disabled={saving}>
              {saving ? 'Publishing...' : 'Publish Job'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

