'use client'

import { useState, useEffect, useRef } from 'react'
import { Profile } from '@/lib/types'
import { mockGetProfile } from '@/lib/mock-api/profile'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Download, FileText, Sparkles, Eye } from 'lucide-react'
import { useAuth } from '@/contexts/auth-context'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

type ResumeTemplate = 'ats' | 'minimal'

interface ResumeBuilderProps {
  onResumeGenerated?: (resumeUrl: string) => void
}

export function ResumeBuilder({ onResumeGenerated }: ResumeBuilderProps) {
  const { user } = useAuth()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [template, setTemplate] = useState<ResumeTemplate>('ats')
  const [includeProjects, setIncludeProjects] = useState(true)
  const [includeBio, setIncludeBio] = useState(true)
  const [generating, setGenerating] = useState(false)
  const resumeRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (user) {
      loadProfile()
    }
  }, [user])

  const loadProfile = async () => {
    if (!user) return
    setLoading(true)
    const data = await mockGetProfile(user.id)
    if (data) {
      setProfile(data)
    }
    setLoading(false)
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
  }

  const calculateDuration = (start: string, end?: string) => {
    if (!start) return ''
    const startDate = new Date(start)
    const endDate = end ? new Date(end) : new Date()
    const months = (endDate.getFullYear() - startDate.getFullYear()) * 12 + 
                   (endDate.getMonth() - startDate.getMonth())
    const years = Math.floor(months / 12)
    const remainingMonths = months % 12
    if (years > 0 && remainingMonths > 0) {
      return `${years} yr${years > 1 ? 's' : ''} ${remainingMonths} mo${remainingMonths > 1 ? 's' : ''}`
    } else if (years > 0) {
      return `${years} yr${years > 1 ? 's' : ''}`
    }
    return `${remainingMonths} mo${remainingMonths > 1 ? 's' : ''}`
  }

  const generatePDF = async () => {
    if (!resumeRef.current || !profile) return

    setGenerating(true)
    try {
      const canvas = await html2canvas(resumeRef.current, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      })

      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()
      const imgWidth = canvas.width
      const imgHeight = canvas.height
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight)
      const imgScaledWidth = imgWidth * ratio
      const imgScaledHeight = imgHeight * ratio
      const xOffset = (pdfWidth - imgScaledWidth) / 2
      const yOffset = 0

      // Add first page
      pdf.addImage(imgData, 'PNG', xOffset, yOffset, imgScaledWidth, imgScaledHeight)

      // Add additional pages if content exceeds one page
      let heightLeft = imgScaledHeight
      let position = 0

      while (heightLeft >= pdfHeight) {
        position = heightLeft - pdfHeight
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', xOffset, position, imgScaledWidth, imgScaledHeight)
        heightLeft -= pdfHeight
      }

      const fileName = `${profile.name.replace(/\s+/g, '_')}_Resume.pdf`
      pdf.save(fileName)

      // Create a blob URL for the generated resume
      const blob = pdf.output('blob')
      const url = URL.createObjectURL(blob)
      
      if (onResumeGenerated) {
        onResumeGenerated(url)
      }
    } catch (error) {
      console.error('Error generating PDF:', error)
    } finally {
      setGenerating(false)
    }
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">Loading profile data...</p>
        </CardContent>
      </Card>
    )
  }

  if (!profile || !profile.name) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground mb-4">
            Please complete your profile first to generate a resume.
          </p>
          <Button asChild>
            <a href="/profile">Go to Profile</a>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <Card className="bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/30 border-blue-200/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Resume Builder
          </CardTitle>
          <CardDescription>
            Generate an ATS-friendly resume from your profile
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Template</Label>
              <Select value={template} onValueChange={(value: ResumeTemplate) => setTemplate(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ats">ATS-Optimized</SelectItem>
                  <SelectItem value="minimal">Minimal</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2 pt-8">
              <Checkbox
                id="include-bio"
                checked={includeBio}
                onCheckedChange={(checked) => setIncludeBio(checked as boolean)}
              />
              <Label htmlFor="include-bio" className="cursor-pointer">
                Include Professional Summary
              </Label>
            </div>
            <div className="flex items-center space-x-2 pt-8">
              <Checkbox
                id="include-projects"
                checked={includeProjects}
                onCheckedChange={(checked) => setIncludeProjects(checked as boolean)}
              />
              <Label htmlFor="include-projects" className="cursor-pointer">
                Include Projects
              </Label>
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={generatePDF} disabled={generating} className="flex-1">
              {generating ? (
                <>
                  <FileText className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Resume Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Resume Preview
          </CardTitle>
          <CardDescription>This is how your resume will look</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg p-8 bg-white" ref={resumeRef}>
            {/* ATS-Optimized Resume Template */}
            <div className="max-w-4xl mx-auto space-y-6" style={{ fontFamily: 'Arial, sans-serif', fontSize: '11pt', lineHeight: '1.4' }}>
              {/* Header */}
              <div className="text-center border-b-2 border-gray-800 pb-4 mb-6">
                <h1 className="text-3xl font-bold mb-2" style={{ fontSize: '24pt', fontWeight: 'bold' }}>
                  {profile.name.toUpperCase()}
                </h1>
                <div className="flex flex-wrap justify-center gap-4 text-sm" style={{ fontSize: '10pt' }}>
                  {profile.mobile && <span>{profile.mobile}</span>}
                  {user?.email && <span>{user.email}</span>}
                  {profile.links?.linkedin && (
                    <span>LinkedIn: {profile.links.linkedin}</span>
                  )}
                  {profile.links?.github && (
                    <span>GitHub: {profile.links.github}</span>
                  )}
                  {profile.links?.portfolio && (
                    <span>Portfolio: {profile.links.portfolio}</span>
                  )}
                </div>
              </div>

              {/* Professional Summary */}
              {includeBio && profile.bio && (
                <div>
                  <h2 className="text-xl font-bold mb-2 uppercase border-b border-gray-400 pb-1" style={{ fontSize: '14pt', fontWeight: 'bold' }}>
                    Professional Summary
                  </h2>
                  <p className="text-justify" style={{ fontSize: '11pt' }}>
                    {profile.bio}
                  </p>
                </div>
              )}

              {/* Skills */}
              {profile.skills && profile.skills.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-2 uppercase border-b border-gray-400 pb-1" style={{ fontSize: '14pt', fontWeight: 'bold' }}>
                    Technical Skills
                  </h2>
                  <p style={{ fontSize: '11pt' }}>
                    {profile.skills.join(' • ')}
                  </p>
                </div>
              )}

              {/* Experience */}
              {profile.experience && profile.experience.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-3 uppercase border-b border-gray-400 pb-1" style={{ fontSize: '14pt', fontWeight: 'bold' }}>
                    Professional Experience
                  </h2>
                  <div className="space-y-4">
                    {profile.experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-start mb-1">
                          <div>
                            <h3 className="font-bold" style={{ fontSize: '12pt', fontWeight: 'bold' }}>
                              {exp.job_title}
                            </h3>
                            <p className="font-semibold" style={{ fontSize: '11pt', fontWeight: '600' }}>
                              {exp.company}
                            </p>
                          </div>
                          <div className="text-right">
                            <p style={{ fontSize: '10pt' }}>
                              {formatDate(exp.start_date)} - {exp.current ? 'Present' : formatDate(exp.end_date || '')}
                            </p>
                            <p className="text-gray-600" style={{ fontSize: '9pt' }}>
                              {calculateDuration(exp.start_date, exp.end_date)}
                            </p>
                          </div>
                        </div>
                        <p className="text-justify mt-1" style={{ fontSize: '10pt' }}>
                          {exp.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education */}
              {profile.education && profile.education.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-3 uppercase border-b border-gray-400 pb-1" style={{ fontSize: '14pt', fontWeight: 'bold' }}>
                    Education
                  </h2>
                  <div className="space-y-3">
                    {profile.education.map((edu) => (
                      <div key={edu.id} className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold" style={{ fontSize: '12pt', fontWeight: 'bold' }}>
                            {edu.degree} in {edu.field}
                          </h3>
                          <p className="font-semibold" style={{ fontSize: '11pt', fontWeight: '600' }}>
                            {edu.institution}
                          </p>
                        </div>
                        <p style={{ fontSize: '10pt' }}>
                          {formatDate(edu.start_date)} - {edu.current ? 'Present' : formatDate(edu.end_date || '')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Projects */}
              {includeProjects && profile.projects && profile.projects.length > 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-3 uppercase border-b border-gray-400 pb-1" style={{ fontSize: '14pt', fontWeight: 'bold' }}>
                    Projects
                  </h2>
                  <div className="space-y-3">
                    {profile.projects.map((proj) => (
                      <div key={proj.id}>
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-bold" style={{ fontSize: '12pt', fontWeight: 'bold' }}>
                            {proj.name}
                            {proj.url && (
                              <span className="font-normal text-blue-600 ml-2" style={{ fontSize: '10pt' }}>
                                ({proj.url})
                              </span>
                            )}
                          </h3>
                          <p style={{ fontSize: '10pt' }}>
                            {formatDate(proj.start_date)} - {proj.end_date ? formatDate(proj.end_date) : 'Present'}
                          </p>
                        </div>
                        <p className="text-justify mb-1" style={{ fontSize: '10pt' }}>
                          {proj.description}
                        </p>
                        {proj.technologies && proj.technologies.length > 0 && (
                          <p className="text-gray-600" style={{ fontSize: '9pt' }}>
                            <span className="font-semibold">Technologies:</span> {proj.technologies.join(', ')}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

