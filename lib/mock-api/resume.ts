export interface ResumeFile {
  id: string
  name: string
  url: string
  uploaded_at: string
}

let resumes: ResumeFile[] = [
  {
    id: 'resume-1',
    name: 'John Doe - Resume.pdf',
    url: '/resumes/john-doe-resume.pdf',
    uploaded_at: '2024-01-10T10:00:00Z',
  },
]

export async function mockUploadResume(
  file: File,
  userId: string
): Promise<ResumeFile> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newResume: ResumeFile = {
        id: `resume-${Date.now()}`,
        name: file.name,
        url: `/resumes/${userId}/${file.name}`,
        uploaded_at: new Date().toISOString(),
      }
      resumes.push(newResume)
      resolve(newResume)
    }, 1500)
  })
}

export async function mockGetResumes(userId: string): Promise<ResumeFile[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Filter resumes by user (in real app, this would be done server-side)
      resolve(resumes)
    }, 400)
  })
}

export async function mockDeleteResume(
  resumeId: string
): Promise<boolean> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = resumes.findIndex((r) => r.id === resumeId)
      if (index >= 0) {
        resumes.splice(index, 1)
        resolve(true)
      } else {
        resolve(false)
      }
    }, 400)
  })
}

export async function mockDownloadResume(resumeId: string): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const resume = resumes.find((r) => r.id === resumeId)
      resolve(resume?.url || '')
    }, 300)
  })
}

