'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/auth-context'
import { useRouter } from 'next/navigation'
import { getResumes, uploadResume, ResumeFile } from '@/lib/api/resume'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'
import { Upload, FileText, Download, Trash2, FileUp } from 'lucide-react'
import { ResumeBuilder } from '@/components/resume-builder'

export default function ResumePage() {
  const { user } = useAuth()
  const router = useRouter()
  const [resumes, setResumes] = useState<ResumeFile[]>([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push('/auth/login')
      return
    }
    loadResumes()
  }, [user])

  const loadResumes = async () => {
    if (!user) return
    setLoading(true)
    const data = await getResumes(user.id)
    setResumes(data)
    setLoading(false)
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !user) return

    setUploading(true)
    try {
      await uploadResume(file, user.id)
      await loadResumes()
    } catch (error) {
      console.error('Upload failed:', error)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Card className="bg-gradient-to-br from-white via-blue-50/40 to-blue-100/30 border-blue-200/50 shadow-blue-lg">
        <CardHeader>
          <CardTitle className="text-blue-900">Resume Management</CardTitle>
          <CardDescription>Upload and manage your resumes</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="upload">
            <TabsList>
              <TabsTrigger value="upload">Upload Resume</TabsTrigger>
              <TabsTrigger value="builder">Resume Builder</TabsTrigger>
            </TabsList>

            <TabsContent value="upload" className="space-y-4">
              <div className="border-2 border-dashed rounded-lg p-8 text-center">
                <FileUp className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <Label htmlFor="resume-upload" className="cursor-pointer">
                  <Button variant="outline" asChild>
                    <span>
                      <Upload className="mr-2 h-4 w-4" />
                      Choose PDF File
                    </span>
                  </Button>
                </Label>
                <Input
                  id="resume-upload"
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  disabled={uploading}
                  className="hidden"
                />
                {uploading && <p className="mt-4 text-sm text-muted-foreground">Uploading...</p>}
                <p className="mt-2 text-sm text-muted-foreground">
                  PDF files only, max 5MB
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Your Resumes</h3>
                {loading ? (
                  <div className="space-y-2">
                    <Skeleton className="h-20" />
                    <Skeleton className="h-20" />
                  </div>
                ) : resumes.length === 0 ? (
                  <p className="text-muted-foreground">No resumes uploaded yet</p>
                ) : (
                  <div className="space-y-2">
                    {resumes.map((resume) => (
                      <Card key={resume.id} className="bg-gradient-to-r from-white via-blue-50/30 to-white border-blue-200/50 hover:from-blue-50/50 hover:via-blue-100/40 transition-all">
                        <CardContent className="flex items-center justify-between p-4">
                          <div className="flex items-center gap-4">
                            <FileText className="h-8 w-8 text-muted-foreground" />
                            <div>
                              <p className="font-medium">{resume.name}</p>
                              <p className="text-sm text-muted-foreground">
                                Uploaded {new Date(resume.uploaded_at).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </Button>
                            <Button variant="outline" size="sm">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </TabsContent>

            <TabsContent value="builder" className="space-y-4">
              <ResumeBuilder />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

