'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { Profile, Experience, Education, Project } from '@/lib/types'
import { getProfile, updateProfile } from '@/lib/api/profile'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { SkillTag } from '@/components/skill-tag'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Plus, X, Trash2 } from 'lucide-react'

// Simple ID generator for client-side
function generateId() {
  return 'id-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9)
}

export default function ProfilePage() {
  const { user } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [profile, setProfile] = useState<Partial<Profile>>({
    name: '',
    bio: '',
    mobile: '',
    skills: [],
    experience: [],
    education: [],
    projects: [],
    links: {},
    preferred_roles: [],
    preferred_locations: [],
  })
  const [newSkill, setNewSkill] = useState('')
  const [newRole, setNewRole] = useState('')
  const [newLocation, setNewLocation] = useState('')

  useEffect(() => {
    if (!user) {
      router.push('/auth/login')
      return
    }
    loadProfile()
  }, [user])

  const loadProfile = async () => {
    if (!user) return
    setLoading(true)
    const data = await getProfile(user.id)
    if (data) {
      setProfile(data)
    }
    setLoading(false)
  }

  const handleSave = async () => {
    if (!user) return
    setSaving(true)
    await updateProfile(user.id, profile)
    setSaving(false)
  }

  const addSkill = () => {
    if (newSkill.trim() && !profile.skills?.includes(newSkill.trim())) {
      setProfile({
        ...profile,
        skills: [...(profile.skills || []), newSkill.trim()],
      })
      setNewSkill('')
    }
  }

  const removeSkill = (skill: string) => {
    setProfile({
      ...profile,
      skills: profile.skills?.filter((s) => s !== skill) || [],
    })
  }

  const addExperience = () => {
    const newExp: Experience = {
      id: generateId(),
      job_title: '',
      company: '',
      start_date: '',
      current: false,
      description: '',
    }
    setProfile({
      ...profile,
      experience: [...(profile.experience || []), newExp],
    })
  }

  const updateExperience = (id: string, data: Partial<Experience>) => {
    setProfile({
      ...profile,
      experience: profile.experience?.map((exp) =>
        exp.id === id ? { ...exp, ...data } : exp
      ) || [],
    })
  }

  const removeExperience = (id: string) => {
    setProfile({
      ...profile,
      experience: profile.experience?.filter((exp) => exp.id !== id) || [],
    })
  }

  const addEducation = () => {
    const newEdu: Education = {
      id: generateId(),
      degree: '',
      institution: '',
      field: '',
      start_date: '',
      current: false,
    }
    setProfile({
      ...profile,
      education: [...(profile.education || []), newEdu],
    })
  }

  const updateEducation = (id: string, data: Partial<Education>) => {
    setProfile({
      ...profile,
      education: profile.education?.map((edu) =>
        edu.id === id ? { ...edu, ...data } : edu
      ) || [],
    })
  }

  const removeEducation = (id: string) => {
    setProfile({
      ...profile,
      education: profile.education?.filter((edu) => edu.id !== id) || [],
    })
  }

  const addProject = () => {
    const newProj: Project = {
      id: generateId(),
      name: '',
      description: '',
      technologies: [],
      start_date: '',
    }
    setProfile({
      ...profile,
      projects: [...(profile.projects || []), newProj],
    })
  }

  const updateProject = (id: string, data: Partial<Project>) => {
    setProfile({
      ...profile,
      projects: profile.projects?.map((proj) =>
        proj.id === id ? { ...proj, ...data } : proj
      ) || [],
    })
  }

  const removeProject = (id: string) => {
    setProfile({
      ...profile,
      projects: profile.projects?.filter((proj) => proj.id !== id) || [],
    })
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-96" />
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/30 border-blue-200/60 shadow-xl shadow-blue-100/40">
        <CardHeader className="bg-gradient-to-r from-blue-600/10 to-indigo-600/10 rounded-t-lg">
          <CardTitle className="bg-gradient-to-r from-blue-700 to-indigo-700 bg-clip-text text-transparent">Profile</CardTitle>
          <CardDescription>Manage your profile information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={profile.name || ''}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={profile.bio || ''}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="mobile">Mobile Number</Label>
            <Input
              id="mobile"
              value={profile.mobile || ''}
              onChange={(e) => setProfile({ ...profile, mobile: e.target.value })}
            />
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
              {profile.skills?.map((skill) => (
                <SkillTag
                  key={skill}
                  skill={skill}
                  onRemove={() => removeSkill(skill)}
                />
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <div className="flex items-center justify-between mb-4">
              <Label>Experience</Label>
              <Button type="button" variant="outline" size="sm" onClick={addExperience}>
                <Plus className="h-4 w-4 mr-2" />
                Add Experience
              </Button>
            </div>
            <div className="space-y-4">
              {profile.experience?.map((exp) => (
                <Card key={exp.id} className="bg-gradient-to-br from-blue-50/50 via-white to-indigo-50/30 border-blue-200/50">
                  <CardContent className="pt-6 space-y-4">
                    <div className="flex justify-end">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeExperience(exp.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Job Title</Label>
                        <Input
                          value={exp.job_title}
                          onChange={(e) => updateExperience(exp.id, { job_title: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Company</Label>
                        <Input
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Start Date</Label>
                        <Input
                          type="date"
                          value={exp.start_date}
                          onChange={(e) => updateExperience(exp.id, { start_date: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>End Date</Label>
                        <Input
                          type="date"
                          value={exp.end_date || ''}
                          onChange={(e) => updateExperience(exp.id, { end_date: e.target.value })}
                          disabled={exp.current}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={exp.current}
                        onChange={(e) => updateExperience(exp.id, { current: e.target.checked })}
                      />
                      <Label>Current Position</Label>
                    </div>
                    <div>
                      <Label>Description</Label>
                      <Textarea
                        value={exp.description}
                        onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <div className="flex items-center justify-between mb-4">
              <Label>Education</Label>
              <Button type="button" variant="outline" size="sm" onClick={addEducation}>
                <Plus className="h-4 w-4 mr-2" />
                Add Education
              </Button>
            </div>
            <div className="space-y-4">
              {profile.education?.map((edu) => (
                <Card key={edu.id} className="bg-gradient-to-br from-blue-50/50 via-white to-indigo-50/30 border-blue-200/50">
                  <CardContent className="pt-6 space-y-4">
                    <div className="flex justify-end">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeEducation(edu.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Degree</Label>
                        <Input
                          value={edu.degree}
                          onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Institution</Label>
                        <Input
                          value={edu.institution}
                          onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Field of Study</Label>
                        <Input
                          value={edu.field}
                          onChange={(e) => updateEducation(edu.id, { field: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Start Date</Label>
                        <Input
                          type="date"
                          value={edu.start_date}
                          onChange={(e) => updateEducation(edu.id, { start_date: e.target.value })}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <div className="flex items-center justify-between mb-4">
              <Label>Projects</Label>
              <Button type="button" variant="outline" size="sm" onClick={addProject}>
                <Plus className="h-4 w-4 mr-2" />
                Add Project
              </Button>
            </div>
            <div className="space-y-4">
              {profile.projects?.map((proj) => (
                <Card key={proj.id} className="bg-gradient-to-br from-blue-50/50 via-white to-indigo-50/30 border-blue-200/50">
                  <CardContent className="pt-6 space-y-4">
                    <div className="flex justify-end">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeProject(proj.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <div>
                      <Label>Project Name</Label>
                      <Input
                        value={proj.name}
                        onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Description</Label>
                      <Textarea
                        value={proj.description}
                        onChange={(e) => updateProject(proj.id, { description: e.target.value })}
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label>URL (Optional)</Label>
                      <Input
                        value={proj.url || ''}
                        onChange={(e) => updateProject(proj.id, { url: e.target.value })}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div>
              <Label>Social Links</Label>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div>
                  <Label htmlFor="linkedin">LinkedIn</Label>
                  <Input
                    id="linkedin"
                    value={profile.links?.linkedin || ''}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        links: { ...profile.links, linkedin: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="github">GitHub</Label>
                  <Input
                    id="github"
                    value={profile.links?.github || ''}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        links: { ...profile.links, github: e.target.value },
                      })
                    }
                  />
                </div>
                <div>
                  <Label htmlFor="portfolio">Portfolio</Label>
                  <Input
                    id="portfolio"
                    value={profile.links?.portfolio || ''}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        links: { ...profile.links, portfolio: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button onClick={handleSave} disabled={saving}>
              {saving ? 'Saving...' : 'Save Profile'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

